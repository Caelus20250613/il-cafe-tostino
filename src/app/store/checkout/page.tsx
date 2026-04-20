'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Truck, Store, Banknote, Wallet, CreditCard } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { sendOrderEmail } from '@/lib/email';
import { STORE_CONFIG } from '@/config/store';
import { calcShippingFee, calcCodFee } from '@/lib/shipping';

export default function CheckoutPage() {
  const { cart, clearCart, totalAmount, totalWeightG } = useCart();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [deliveryMethod, setDeliveryMethod] = useState<'shipping' | 'pickup'>('shipping');
  const [paymentMethod, setPaymentMethod] = useState<'bank_transfer' | 'cod' | 'credit_card'>(
    'bank_transfer'
  );
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    postalCode: '',
    address: '',
  });

  // カートが空の場合
  if (cart.length === 0 && !isSubmitted) {
    return (
      <main className="min-h-[calc(100vh-200px)] bg-background-alt py-16 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="font-heading text-4xl text-secondary font-bold mb-4">カートが空です</h1>
          <p className="text-text-secondary mb-8">
            商品を選択してからチェックアウトしてください。
          </p>
          <Link
            href="/store"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition font-bold"
          >
            <ArrowLeft size={20} />
            ストアに戻る
          </Link>
        </div>
      </main>
    );
  }

  const subtotal = totalAmount;
  const shipping = deliveryMethod === 'pickup' ? 0 : calcShippingFee(totalWeightG);
  // COD fee is based on the subtotal + shipping (the amount collected at delivery)
  const codFee = paymentMethod === 'cod' ? calcCodFee(subtotal + shipping) : 0;
  const total = subtotal + shipping + codFee;

  const handleChange = (key: keyof typeof formData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setFormData(prev => ({ ...prev, [key]: e.target.value }));

  // バリデーション通過後に確認ダイアログを開く
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isValid =
      deliveryMethod === 'pickup'
        ? formData.name && formData.email && formData.phone
        : formData.name && formData.email && formData.phone && formData.postalCode && formData.address;

    if (!isValid) {
      alert('すべての必須項目を入力してください。');
      return;
    }

    setIsConfirmOpen(true);
  };

  // 確認ダイアログで「確定」を押したとき送信
  const handleConfirm = async () => {
    setIsLoading(true);

    const fullAddress =
      deliveryMethod === 'pickup'
        ? '【店頭受け取り】'
        : `〒${formData.postalCode} ${formData.address}`;

    await sendOrderEmail({
      ...formData,
      address: fullAddress,
      cart,
      totalAmount: total,
      paymentMethod: paymentMethod === 'cod' ? 'cod' : 'bank_transfer',
    });

    setIsLoading(false);
    setIsConfirmOpen(false);
    setIsSubmitted(true);
    clearCart();
  };

  return (
    <>
    {/* ── 注文内容確認ダイアログ ── */}
    {isConfirmOpen && (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* オーバーレイ */}
        <div
          className="absolute inset-0 bg-black/50"
          onClick={() => !isLoading && setIsConfirmOpen(false)}
        />

        {/* モーダル本体 */}
        <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
          <div className="p-6 border-b border-gray-100">
            <h2 className="font-heading text-2xl text-secondary font-bold">注文内容の確認</h2>
            <p className="text-sm text-text-muted mt-1">内容をご確認のうえ、確定してください。</p>
          </div>

          <div className="p-6 space-y-6">
            {/* お客様情報 */}
            <div>
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">お客様情報</h3>
              <div className="bg-gray-50 rounded-lg p-4 text-sm space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-500">お名前</span>
                  <span className="font-bold">{formData.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">メール</span>
                  <span className="font-bold break-all text-right ml-4">{formData.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">電話番号</span>
                  <span className="font-bold">{formData.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">お届け先</span>
                  <span className="font-bold text-right ml-4">
                    {deliveryMethod === 'pickup'
                      ? '店頭受け取り'
                      : `〒${formData.postalCode} ${formData.address}`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">お支払い</span>
                  <span className="font-bold">
                    {paymentMethod === 'bank_transfer' ? '銀行振り込み' : '代金引換'}
                  </span>
                </div>
              </div>
            </div>

            {/* ご注文内容 */}
            <div>
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">ご注文内容</h3>
              <div className="space-y-2">
                {cart.map(item => (
                  <div key={item.cartId} className="flex justify-between items-center text-sm">
                    <div>
                      <span className="font-bold text-secondary">{item.name}</span>
                      <span className="text-gray-400 ml-2">{item.grams}g × {item.quantity}個</span>
                    </div>
                    <span className="font-bold">¥{(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 金額内訳 */}
            <div className="bg-gray-50 rounded-lg p-4 text-sm space-y-2">
              <div className="flex justify-between">
                <span>小計</span>
                <span>¥{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>送料</span>
                <span>{shipping === 0 ? '無料' : `¥${shipping.toLocaleString()}`}</span>
              </div>
              {paymentMethod === 'cod' && (
                <div className="flex justify-between">
                  <span>代引き手数料</span>
                  <span>¥{codFee.toLocaleString()}</span>
                </div>
              )}
              <div className="border-t border-gray-200 pt-2 mt-2 flex justify-between items-center">
                <span className="font-bold text-base">合計</span>
                <span className="text-2xl font-bold text-secondary">¥{total.toLocaleString()}</span>
              </div>
              <p className="text-[10px] text-gray-400 text-right">（税込・全費用込）</p>
            </div>
          </div>

          {/* ボタンエリア */}
          <div className="p-6 border-t border-gray-100 flex gap-3">
            <button
              type="button"
              onClick={() => setIsConfirmOpen(false)}
              disabled={isLoading}
              className="flex-1 px-4 py-3 border-2 border-gray-200 text-gray-600 rounded-lg font-bold text-sm hover:bg-gray-50 transition disabled:opacity-50"
            >
              戻って修正する
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              disabled={isLoading}
              className="flex-1 px-4 py-3 bg-primary text-white rounded-lg font-bold text-sm hover:bg-primary-dark transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? '送信中...' : '注文を確定する'}
            </button>
          </div>
        </div>
      </div>
    )}

    <main className="min-h-[calc(100vh-200px)] bg-background-alt py-16 px-4">
      <div className="max-w-4xl mx-auto">
        {!isSubmitted ? (
          <>
            <div className="mb-12">
              <Link
                href="/store"
                className="inline-flex items-center gap-2 text-secondary hover:text-primary transition font-bold mb-4"
              >
                <ArrowLeft size={20} />
                ストアに戻る
              </Link>
              <h1 className="font-heading text-4xl text-secondary font-bold">ご注文手続き</h1>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* 左カラム: フォーム */}
              <div className="lg:col-span-2 space-y-8">
                {/* ご注文内容 */}
                <div className="bg-white rounded-lg p-6 shadow-md">
                  <h2 className="font-heading text-2xl text-secondary font-bold mb-6">
                    ご注文内容
                  </h2>
                  <div className="space-y-4 border-b border-gray-200 pb-6 mb-6">
                    {cart.map(item => (
                      <div key={item.cartId} className="flex justify-between items-center">
                        <div>
                          <h3 className="font-bold text-secondary text-sm">{item.name}</h3>
                          <p className="text-xs text-gray-500">
                            {item.grams}g × {item.quantity}個
                          </p>
                        </div>
                        <p className="font-bold text-sm">
                          ¥{(item.price * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>小計</span>
                      <span className="font-bold">¥{subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>送料</span>
                      <span className="font-bold">
                        {shipping === 0 ? '無料' : `¥${shipping.toLocaleString()}`}
                      </span>
                    </div>
                    {deliveryMethod === 'shipping' && (
                      <p className="text-xs text-gray-400 pt-1">
                        ※ 重量により送料が変動します（ゆうパック基準）
                      </p>
                    )}
                  </div>
                </div>

                {/* お届け方法 + お客様情報 + 支払い */}
                <div className="bg-white rounded-lg p-6 shadow-md">
                  <h2 className="font-heading text-2xl text-secondary font-bold mb-6">
                    お届け方法
                  </h2>

                  <div className="grid grid-cols-2 gap-4 mb-8">
                    {(
                      [
                        { method: 'shipping', icon: Truck, label: '配送', sub: 'ご自宅にお届け' },
                        { method: 'pickup', icon: Store, label: '店頭受け取り', sub: '送料無料' },
                      ] as const
                    ).map(({ method, icon: Icon, label, sub }) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setDeliveryMethod(method)}
                        className={`p-4 border-2 rounded-lg flex flex-col items-center gap-2 transition ${
                          deliveryMethod === method
                            ? 'border-primary bg-primary/5'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <Icon
                          size={28}
                          className={deliveryMethod === method ? 'text-primary' : 'text-gray-400'}
                        />
                        <span
                          className={`font-bold text-sm ${
                            deliveryMethod === method ? 'text-primary' : 'text-gray-600'
                          }`}
                        >
                          {label}
                        </span>
                        <span className="text-xs text-gray-500">{sub}</span>
                      </button>
                    ))}
                  </div>

                  {deliveryMethod === 'pickup' && (
                    <div className="bg-accent/10 border border-accent/30 rounded-lg p-4 mb-6 text-sm text-secondary">
                      <strong>店舗情報：</strong>
                      <br />
                      イルカフェ・トスティーノ
                      <br />
                      〒770-0944 徳島県徳島市南昭和町1丁目23
                      <br />
                      TEL: 088-625-0015（10:00〜17:00 月〜土）
                    </div>
                  )}

                  <h2 className="font-heading text-2xl text-secondary font-bold mb-6">
                    お客様情報
                  </h2>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* 共通フィールド */}
                    {(
                      [
                        { key: 'name', label: 'お名前', type: 'text', placeholder: '山田 太郎' },
                        {
                          key: 'email',
                          label: 'メールアドレス',
                          type: 'email',
                          placeholder: 'yamada@example.com',
                        },
                        {
                          key: 'phone',
                          label: '電話番号',
                          type: 'tel',
                          placeholder: '090-1234-5678',
                        },
                      ] as const
                    ).map(({ key, label, type, placeholder }) => (
                      <div key={key}>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                          {label} <span className="text-red-500">*</span>
                        </label>
                        <input
                          type={type}
                          value={formData[key]}
                          onChange={handleChange(key)}
                          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                          placeholder={placeholder}
                          required
                        />
                      </div>
                    ))}

                    {/* 配送時のみ: 郵便番号 + 住所 */}
                    {deliveryMethod === 'shipping' && (
                      <>
                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-2">
                            郵便番号 <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            value={formData.postalCode}
                            onChange={e =>
                              setFormData(prev => ({
                                ...prev,
                                postalCode: e.target.value.replace(/\D/g, '').slice(0, 7),
                              }))
                            }
                            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                            placeholder="1234567（ハイフンなし）"
                            maxLength={7}
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-2">
                            配送先住所 <span className="text-red-500">*</span>
                          </label>
                          <textarea
                            value={formData.address}
                            onChange={handleChange('address')}
                            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                            placeholder="都道府県から番地まで入力"
                            rows={2}
                            required
                          />
                        </div>
                      </>
                    )}

                    {/* 支払い方法 */}
                    <div className="pt-8 border-t border-gray-100">
                      <h2 className="font-heading text-2xl text-secondary font-bold mb-6">
                        お支払い方法
                      </h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        {(
                          [
                            {
                              method: 'bank_transfer',
                              icon: Banknote,
                              label: '銀行振り込み',
                              sub: '振込確認後の発送',
                              disabled: false,
                            },
                            {
                              method: 'cod',
                              icon: Wallet,
                              label: '代金引換',
                              sub: '商品到着時にお支払い',
                              disabled: false,
                            },
                          ] as const
                        ).map(({ method, icon: Icon, label, sub }) => (
                          <button
                            key={method}
                            type="button"
                            onClick={() => setPaymentMethod(method)}
                            className={`p-4 border-2 rounded-lg flex items-center gap-4 transition text-left ${
                              paymentMethod === method
                                ? 'border-primary bg-primary/5'
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                          >
                            <Icon
                              size={24}
                              className={paymentMethod === method ? 'text-primary' : 'text-gray-400'}
                            />
                            <div>
                              <span
                                className={`block font-bold text-sm ${
                                  paymentMethod === method ? 'text-primary' : 'text-gray-600'
                                }`}
                              >
                                {label}
                              </span>
                              <span className="text-xs text-gray-500">{sub}</span>
                            </div>
                          </button>
                        ))}

                        {/* クレジットカード（準備中） */}
                        <button
                          type="button"
                          disabled
                          className="p-4 border-2 border-gray-100 rounded-lg flex items-center gap-4 opacity-40 cursor-not-allowed text-left"
                        >
                          <CreditCard size={24} className="text-gray-300" />
                          <div>
                            <span className="block font-bold text-sm text-gray-400">
                              クレジットカード
                            </span>
                            <span className="text-xs text-gray-400">準備中</span>
                          </div>
                        </button>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full px-6 py-4 bg-primary text-white rounded-lg hover:bg-primary-dark transition font-bold text-base mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isLoading ? '送信中...' : '注文を確定する'}
                    </button>

                    <p className="text-xs text-center text-text-muted mt-2">
                      注文確定により
                      <Link href="/legal" className="underline hover:text-primary mx-1">
                        特定商取引法に基づく表記
                      </Link>
                      および
                      <Link href="/privacy" className="underline hover:text-primary mx-1">
                        プライバシーポリシー
                      </Link>
                      に同意したものとみなします
                    </p>
                  </form>
                </div>
              </div>

              {/* 右カラム: 合計サマリー */}
              <div className="sticky top-24 h-fit">
                <div className="bg-white rounded-lg p-6 shadow-md">
                  <h3 className="font-heading text-xl text-secondary font-bold mb-6">合計</h3>
                  <div className="space-y-2 mb-4 border-b border-gray-200 pb-4 text-sm">
                    <div className="flex justify-between">
                      <span>小計</span>
                      <span>¥{subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>送料</span>
                      <span>{shipping === 0 ? '無料' : `¥${shipping.toLocaleString()}`}</span>
                    </div>
                    {paymentMethod === 'cod' && (
                      <div className="flex justify-between">
                        <span>代引き手数料</span>
                        <span>{codFee === 0 ? '無料' : `¥${codFee.toLocaleString()}`}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-bold">合計</span>
                    <div className="text-right">
                      <span className="text-3xl font-bold text-secondary">
                        ¥{total.toLocaleString()}
                      </span>
                      <p className="text-[10px] text-gray-400 mt-1">（税込・全費用込）</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          /* 注文完了画面 */
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-lg p-8 shadow-md text-center">
              <div className="mb-6">
                <div className="inline-flex w-16 h-16 bg-primary text-white rounded-full items-center justify-center text-3xl font-bold">
                  ✓
                </div>
              </div>
              <h1 className="font-heading text-4xl text-secondary font-bold mb-4">ご注文完了</h1>
              <p className="text-text-secondary mb-8">
                ご注文ありがとうございました。
                <br />
                ご入力いただいたメールアドレスに確認メールをお送りします。
              </p>

              {/* 注文者情報 */}
              <div className="bg-background-alt rounded-lg p-6 mb-8 text-left text-sm space-y-2">
                <h2 className="font-bold text-secondary mb-3">お客様情報</h2>
                <p>
                  <span className="text-gray-500">お名前：</span>
                  <span className="font-bold">{formData.name}</span>
                </p>
                <p>
                  <span className="text-gray-500">メールアドレス：</span>
                  <span className="font-bold">{formData.email}</span>
                </p>
                <p>
                  <span className="text-gray-500">お支払い方法：</span>
                  <span className="font-bold">
                    {paymentMethod === 'bank_transfer' ? '銀行振り込み' : '代金引換'}
                  </span>
                </p>
              </div>

              {/* 支払い案内 */}
              <div className="bg-white border-2 border-primary/20 rounded-lg p-6 mb-8 text-left">
                {paymentMethod === 'bank_transfer' ? (
                  <>
                    <h3 className="font-bold text-primary mb-3 flex items-center gap-2">
                      <Banknote size={20} />
                      お振込先のご案内
                    </h3>
                    <div className="space-y-3 text-sm text-secondary">
                      <p>
                        以下の口座へ商品代金のお振込みをお願いいたします。
                        <br />
                        振込確認後、商品を発送いたします。
                      </p>
                      <div className="bg-gray-50 p-4 rounded border border-gray-200 font-mono text-xs space-y-1">
                        <p>銀行名：{STORE_CONFIG.bank.bankName}</p>
                        <p>支店名：{STORE_CONFIG.bank.branchName}</p>
                        <p>口座種別：{STORE_CONFIG.bank.accountType}</p>
                        <p>口座番号：{STORE_CONFIG.bank.accountNumber}</p>
                        <p>口座名義：{STORE_CONFIG.bank.accountHolder}</p>
                      </div>
                      <p className="text-xs text-gray-500">
                        ※振込手数料はお客様負担です。
                        <br />
                        ※ご注文から{STORE_CONFIG.bank.transferDeadlineDays}日以内の振込をお願いいたします。
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <h3 className="font-bold text-primary mb-3 flex items-center gap-2">
                      <Wallet size={20} />
                      代金引換について
                    </h3>
                    <div className="space-y-2 text-sm text-secondary">
                      <p>商品到着時に、配送員にお支払いください。</p>
                      <p className="font-bold">お支払い合計金額：¥{total.toLocaleString()}</p>
                      <p className="text-xs text-gray-500">※お支払いは現金のみとなります。</p>
                    </div>
                  </>
                )}
              </div>

              <Link
                href="/"
                className="inline-block w-full px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition font-bold"
              >
                ホームに戻る
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
    </>
  );
}
