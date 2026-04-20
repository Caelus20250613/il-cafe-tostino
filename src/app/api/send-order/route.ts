import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { STORE_CONFIG } from '@/config/store';

const { store, bank } = STORE_CONFIG;

function createTransporter() {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });
}

interface OrderItem {
  cartId: string;
  name: string;
  grams: number;
  price: number;
  quantity: number;
}

interface OrderRequestBody {
  name: string;
  email: string;
  phone: string;
  address: string;
  cart: OrderItem[];
  totalAmount: number;
  paymentMethod: 'bank_transfer' | 'cod';
}

function formatItems(cart: OrderItem[]): string {
  return cart
    .map(
      item =>
        `・${item.name}（${item.grams}g）× ${item.quantity}個　¥${(item.price * item.quantity).toLocaleString('ja-JP')}`
    )
    .join('\n');
}

function paymentLabel(method: string): string {
  return method === 'bank_transfer' ? '銀行振り込み' : '代金引換';
}

function storeMailText(body: OrderRequestBody): string {
  return `
【新しいご注文が届きました】

■ お客様情報
お名前：${body.name}
メール：${body.email}
電話番号：${body.phone}
お届け先：${body.address}

■ ご注文内容
${formatItems(body.cart)}

■ お支払い方法：${paymentLabel(body.paymentMethod)}
■ 合計金額：¥${body.totalAmount.toLocaleString('ja-JP')}（税込・全費用込）

■ 注文日時：${new Date().toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' })}
`.trim();
}

function customerMailText(body: OrderRequestBody): string {
  const bankSection =
    body.paymentMethod === 'bank_transfer'
      ? `
【お振込先】
銀行名：${bank.bankName}
支店名：${bank.branchName}
口座種別：${bank.accountType}
口座番号：${bank.accountNumber}
口座名義：${bank.accountHolder}

※ご注文から${bank.transferDeadlineDays}日以内にお振込みください。振込手数料はお客様負担となります。
`
      : `
【代金引換】
商品到着時に配送員へ現金でお支払いください。
お支払い合計金額：¥${body.totalAmount.toLocaleString('ja-JP')}
`;

  const shippingNote =
    body.paymentMethod === 'bank_transfer'
      ? `お振込み確認後、${store.shippingDays}に発送いたします。`
      : `ご注文確認後、${store.shippingDays}に発送いたします。`;

  return `
${body.name} 様

この度はイルカフェ・トスティーノへのご注文ありがとうございます。
以下の内容でご注文を承りました。

■ ご注文内容
${formatItems(body.cart)}

■ お支払い方法：${paymentLabel(body.paymentMethod)}
■ 合計金額：¥${body.totalAmount.toLocaleString('ja-JP')}（税込・全費用込）
${bankSection}
■ 発送について
${shippingNote}

ご不明な点がございましたらお気軽にお問い合わせください。

─────────────────────────
${store.name}
〒${store.postalCode} ${store.address}
TEL: ${store.phone}（${store.hours}）
MAIL: ${store.email}
─────────────────────────
`.trim();
}

export async function POST(req: NextRequest) {
  try {
    const body: OrderRequestBody = await req.json();

    if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
      console.warn('[send-order] GMAIL credentials not set. Skipping email send.');
      return NextResponse.json({ ok: true, demo: true });
    }

    const transporter = createTransporter();

    await transporter.sendMail({
      from: `"TOSTINO 注文システム" <${process.env.GMAIL_USER}>`,
      to: store.email,
      subject: `【新規注文】${body.name} 様より`,
      text: storeMailText(body),
    });

    await transporter.sendMail({
      from: `"${store.name}" <${process.env.GMAIL_USER}>`,
      to: body.email,
      subject: `【${store.name}】ご注文ありがとうございます`,
      text: customerMailText(body),
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('[send-order] Failed to send email:', error);
    return NextResponse.json({ ok: false, error: 'Failed to send email' }, { status: 500 });
  }
}
