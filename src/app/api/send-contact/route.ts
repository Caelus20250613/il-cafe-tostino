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

interface ContactRequestBody {
  user_name: string;
  user_email: string;
  message: string;
}

export async function POST(req: NextRequest) {
  try {
    const body: ContactRequestBody = await req.json();

    if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
      console.warn('[send-contact] GMAIL credentials not set. Skipping email send.');
      return NextResponse.json({ ok: true, demo: true });
    }

    const transporter = createTransporter();

    // 店舗への通知
    await transporter.sendMail({
      from: `"TOSTINO お問い合わせ" <${process.env.GMAIL_USER}>`,
      to: STORE_EMAIL,
      subject: `【お問い合わせ】${body.user_name} 様`,
      text: `
お名前：${body.user_name}
メールアドレス：${body.user_email}
受信日時：${new Date().toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' })}

【お問い合わせ内容】
${body.message}
`.trim(),
    });

    // 顧客への自動返信
    await transporter.sendMail({
      from: `"イルカフェ・トスティーノ" <${process.env.GMAIL_USER}>`,
      to: body.user_email,
      subject: '【イルカフェ・トスティーノ】お問い合わせを受け付けました',
      text: `
${body.user_name} 様

お問い合わせありがとうございます。
以下の内容で受け付けました。2〜3営業日以内にご返信いたします。

【お問い合わせ内容】
${body.message}

─────────────────────────
イルカフェ・トスティーノ
〒770-0944 徳島県徳島市南昭和町1丁目23 三谷第一ビル1F
TEL: 088-625-0015（10:00〜17:00 月〜土）
MAIL: tosu0015022@gmail.com
─────────────────────────
`.trim(),
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('[send-contact] Failed to send email:', error);
    return NextResponse.json({ ok: false, error: 'Failed to send email' }, { status: 500 });
  }
}
