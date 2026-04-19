"use client";

import { useState, FormEvent, useRef } from 'react';

type Status = 'idle' | 'sending' | 'success' | 'error';

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    setStatus('sending');

    try {
      const res = await fetch('/api/send-contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_name: data.get('user_name'),
          user_email: data.get('user_email'),
          message: data.get('message'),
        }),
      });

      if (res.ok) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="max-w-xl mx-auto bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-gray-100 text-center">
        <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
          ✓
        </div>
        <h3 className="font-heading text-2xl text-primary mb-2">送信完了</h3>
        <p className="text-text-secondary text-sm leading-loose">
          お問い合わせありがとうございます。
          <br />
          2〜3営業日以内にご返信いたします。
        </p>
        <button
          onClick={() => setStatus('idle')}
          className="mt-6 text-sm text-accent underline hover:text-primary transition-colors"
        >
          別のお問い合わせをする
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-gray-100">
      <form ref={formRef} className="space-y-6" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="user_name" className="block text-sm font-bold text-gray-700 mb-2">
            お名前
          </label>
          <input
            type="text"
            id="user_name"
            name="user_name"
            required
            className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
          />
        </div>

        <div>
          <label htmlFor="user_email" className="block text-sm font-bold text-gray-700 mb-2">
            メールアドレス
          </label>
          <input
            type="email"
            id="user_email"
            name="user_email"
            required
            className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-bold text-gray-700 mb-2">
            お問い合わせ内容
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
          />
        </div>

        {status === 'error' && (
          <p className="text-red-500 text-sm">
            送信に失敗しました。お手数ですが
            <a href="tel:088-625-0015" className="underline mx-1">
              お電話
            </a>
            またはメール（tosu0015022@gmail.com）でお問い合わせください。
          </p>
        )}

        <button
          type="submit"
          disabled={status === 'sending'}
          className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
        >
          {status === 'sending' ? '送信中...' : '送信する'}
        </button>
      </form>
    </div>
  );
}
