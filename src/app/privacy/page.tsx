export const metadata = {
  title: 'プライバシーポリシー | Il Cafe Tostino',
  description: 'イルカフェ・トスティーノのプライバシーポリシー',
};

const sections = [
  {
    title: '1. 個人情報の取得',
    content: (
      <>
        <p>当店は、お客様からご注文・お問い合わせいただく際に、以下の個人情報を取得します。</p>
        <ul className="list-disc pl-6 mt-2 space-y-1">
          <li>氏名</li>
          <li>メールアドレス</li>
          <li>電話番号</li>
          <li>配送先住所</li>
        </ul>
      </>
    ),
  },
  {
    title: '2. 個人情報の利用目的',
    content: (
      <ul className="list-disc pl-6 space-y-1">
        <li>ご注文商品の発送および連絡</li>
        <li>お問い合わせへの回答</li>
        <li>サービス改善のための分析（個人を特定しない形式）</li>
      </ul>
    ),
  },
  {
    title: '3. 個人情報の第三者提供',
    content: (
      <p>
        当店は、法令に基づく場合を除き、お客様の同意なしに第三者へ個人情報を提供することはありません。なお、商品の配送のために配送業者へ必要な情報を提供する場合があります。
      </p>
    ),
  },
  {
    title: '4. 個人情報の管理',
    content: (
      <p>
        取得した個人情報は、適切な安全管理措置を講じて保護します。不要になった個人情報は速やかに削除します。
      </p>
    ),
  },
  {
    title: '5. Cookie の使用',
    content: (
      <p>
        当サイトでは、ショッピングカートの機能のためにブラウザの localStorage
        を使用しています。これはお客様のデバイスにのみ保存され、当店サーバーには送信されません。
      </p>
    ),
  },
  {
    title: '6. お問い合わせ',
    content: (
      <>
        <p>個人情報の取扱いに関するお問い合わせは、下記までご連絡ください。</p>
        <address className="not-italic mt-2">
          <p>イルカフェ・トスティーノ</p>
          <p>メール：info@tostino.jp</p>
          <p>TEL：088-625-0015</p>
        </address>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background-main pt-32 pb-24">
      <div className="container mx-auto px-6 max-w-3xl">
        <h1 className="font-heading text-4xl font-bold text-primary mb-4">
          プライバシーポリシー
        </h1>
        <p className="text-text-muted text-sm mb-12">制定日：2025年1月1日</p>

        <div className="space-y-12 text-text-secondary text-sm leading-loose">
          {sections.map(({ title, content }) => (
            <section key={title}>
              <h2 className="font-heading text-xl font-bold text-primary mb-4">{title}</h2>
              {content}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
