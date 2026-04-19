export const metadata = {
  title: '特定商取引法に基づく表記 | Il Cafe Tostino',
  description: 'イルカフェ・トスティーノの特定商取引法に基づく表記',
};

const items = [
  { label: '販売業者', value: 'イルカフェ・トスティーノ' },
  { label: '運営責任者', value: '三谷 晃弘' },
  { label: '所在地', value: '〒770-0944 徳島県徳島市南昭和町1丁目23 三谷第一ビル1F' },
  { label: '電話番号', value: '088-625-0015（受付時間：10:00〜17:00 月〜土）' },
  { label: 'メールアドレス', value: 'info@tostino.jp' },
  { label: '販売URL', value: 'https://tostino.jp/store' },
  { label: '販売価格', value: '各商品ページに記載（税込）' },
  { label: '商品代金以外の費用', value: '送料：500円（税込）／5,000円以上のご注文で送料無料' },
  { label: 'お支払い方法', value: '銀行振込・代金引換（クレジットカード準備中）' },
  { label: 'お支払い時期', value: '銀行振込：ご注文後7日以内／代金引換：商品お届け時' },
  { label: '商品のお届け時期', value: '入金確認後3〜5営業日以内に発送' },
  {
    label: '返品・交換',
    value:
      '商品到着後7日以内の未開封品に限り返品・交換可。お客様都合の返品は送料お客様負担。不良品の場合は当店負担にて対応いたします。',
  },
];

export default function LegalPage() {
  return (
    <main className="min-h-screen bg-background-main pt-32 pb-24">
      <div className="container mx-auto px-6 max-w-3xl">
        <h1 className="font-heading text-4xl font-bold text-primary mb-12">
          特定商取引法に基づく表記
        </h1>

        <dl className="space-y-8">
          {items.map(({ label, value }) => (
            <div
              key={label}
              className="grid grid-cols-1 md:grid-cols-3 gap-2 border-b border-gray-100 pb-6"
            >
              <dt className="font-bold text-primary text-sm tracking-wide">{label}</dt>
              <dd className="md:col-span-2 text-sm leading-relaxed text-text-secondary">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </main>
  );
}
