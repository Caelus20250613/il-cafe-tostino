import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const STORE_EMAIL = 'tosu0015022@gmail.com';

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

// 店舗宛メール本文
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
■ 合計金額：¥${body.totalAmount.toLocaleString('ja-JP')}（税込・送料込）

■ 注文日時：${new Date().toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' })}
`.trim();
}

// 顧客宛メール本文
function customerMailText(body: OrderRequestBody): string {
  const bankInfo =
    body.paymentMethod === 'bank_transfer'
      ? `
【お振込先】
銀行名：徳島大正銀行
支店名：昭和町支店
口座種別：普通
口座番号：1234567
口座名義：トスティーノ　ミタニ　アキヒロ

※ご注文から7日以内にお振込みください。振込手数料はお客様負担となります。
`
      : `
【代金引換】
商品到着時に配送員へ現金でお支払いください。
お支払い合計金額：¥${body.totalAmount.toLocaleString('ja-JP')}
`;

  return `
${body.name} 様

この度はイルカフェ・トスティーノへのご注文ありがとうございます。
以下の内容でご注文を承りました。

■ ご注文内容
${formatItems(body.cart)}

■ お支払い方法：${paymentLabel(body.paymentMethod)}
■ 合計金額：¥${body.totalAmount.toLocaleString('ja-JP')}（税込・送料込）
${bankInfo}
■ 発送について
${body.paymentMethod === 'bank_transfer' ? 'お振込み確認後、3〜5営業日以内に発送いたします。' : 'ご注文確認後、3〜5営業日以内に発送いたします。'}

ご不明な点がございましたらお気軽にお問い合わせください。

─────────────────────────
イルカフェ・トスティーノ
〒770-0944 徳島県徳島市南昭和町1丁目23 三谷第一ビル1F
TEL: 088-625-0015（10:00〜17:00 月〜土）
MAIL: tosu0015022@gmail.com
─────────────────────────
`.trim();
}

export async function POST(req: NextRequest) {
  try {
    const body: OrderRequestBody = await req.json();

    if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
      // 環境変数未設定時は 200 を返してフロントが完了扱いにできるようにする
      console.warn('[send-order] GMAIL credentials not set. Skipping email send.');
      return NextResponse.json({ ok: true, demo: true });
    }

    const transporter = createTransporter();

    // 店舗への通知メール
    await transporter.sendMail({
      from: `"TOSTINO 注文システム" <${process.env.GMAIL_USER}>`,
      to: STORE_EMAIL,
      subject: `【新規注文】${body.name} 様より`,
      text: storeMailText(body),
    });

    // 顧客への確認メール
    await transporter.sendMail({
      from: `"イルカフェ・トスティーノ" <${process.env.GMAIL_USER}>`,
      to: body.email,
      subject: '【イルカフェ・トスティーノ】ご注文ありがとうございます',
      text: customerMailText(body),
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('[send-order] Failed to send email:', error);
    return NextResponse.json({ ok: false, error: 'Failed to send email' }, { status: 500 });
  }
}
