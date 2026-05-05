# 開発ガイド

## セットアップ

### 1. 環境準備

```bash
# Node.js 18+ がインストール済みか確認
node --version

# プロジェクトフォルダに移動
cd /Users/mitaniFDC/Desktop/合同会社カエルスパートナーズ/product/tosu0015

# 依存関係をインストール
npm install

# 開発サーバーを起動
npm run dev
```

ブラウザで `http://localhost:3000` を開いてサイトが表示されることを確認。

### 2. VS Code 設定（推奨）

以下の拡張機能をインストール:
- **Tailwind CSS IntelliSense** - Tailwind クラスの補完
- **ES7+ React/Redux/React-Native snippets** - React スニペット
- **TypeScript Vue Plugin** - TypeScript サポート

## コーディング規約

### ファイル・フォルダ命名

| 対象 | 規則 | 例 |
|------|------|-----|
| コンポーネント | PascalCase | `Header.tsx`, `MenuHighlights.tsx` |
| ページ | kebab-case (自動) | `page.tsx` (Next.js の規約) |
| ユーティリティ | camelCase | `helpers.ts`, `constants.ts` |
| フォルダ | kebab-case | `src/components/`, `src/utils/` |

### コンポーネント構造

#### クライアントコンポーネント（インタラクティブ）

```tsx
'use client';  // ← これが重要！

import { useState } from 'react';

interface Props {
  title: string;
  onClose?: () => void;
}

export default function MyComponent({ title, onClose }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <h1>{title}</h1>
      {/* JSX */}
    </div>
  );
}
```

#### サーバーコンポーネント（静的表示）

```tsx
// 'use client' なし

interface Props {
  data: string;
}

export default function StaticComponent({ data }: Props) {
  return (
    <div>
      <p>{data}</p>
    </div>
  );
}
```

**ルール**:
- インタラクション（onClick, useState, useEffect）が必要 → `'use client'`
- 静的表示のみ → `'use client'` なし
- 詳細は [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) 参照

### Tailwind CSS クラス

#### 便利なパターン集

```tsx
// グリッドレイアウト（レスポンシブ）
<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

// フレックスレイアウト
<div className="flex items-center justify-between gap-4">

// カラーシステム
text-coffee-darkBrown
bg-coffee-lightBeige
border-coffee-beige
hover:bg-coffee-lightBrown

// レスポンシブテキストサイズ
text-lg sm:text-xl md:text-2xl

// シャドウ
shadow-md hover:shadow-lg transition

// 丸角
rounded-lg
rounded-full  // ボタン向け
```

#### 実装例

```tsx
<div className="max-w-6xl mx-auto px-4 py-16">
  <h2 className="font-serif text-3xl text-center text-coffee-darkBrown mb-12">
    Heading
  </h2>
  <div className="grid md:grid-cols-3 gap-8">
    <div className="bg-coffee-lightBeige rounded-lg p-6 shadow-md hover:shadow-lg transition">
      Content
    </div>
  </div>
</div>
```

### JSDoc コメント

パブリック関数・コンポーネントには JSDoc を記載:

```tsx
/**
 * ユーザー情報を取得する
 * @param userId - ユーザーID
 * @returns ユーザーオブジェクト
 * @example
 * const user = await fetchUser('123');
 */
async function fetchUser(userId: string) {
  // ...
}
```

### 型定義

`any` は避け、常に明示的な型を指定:

```tsx
// ❌ NG
function myFunction(data: any) {
  // ...
}

// ✅ OK
interface UserData {
  id: string;
  name: string;
  email: string;
}

function myFunction(data: UserData) {
  // ...
}
```

## よく行う編集

### テキストを変更したい

各コンポーネントで該当する文字列を編集:

```tsx
// src/components/Header.tsx の例
<h1 className="...">Il Cafe Tostino</h1>  {/* ← ここを編集 */}

// src/components/ShopInfo.tsx の例
<p>徳島県徳島市南昭和町1丁目23</p>  {/* ← 住所をここで編集 */}
```

### 画像を変更したい

Unsplash のフォトID を変更:

```tsx
// 現在
src="https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=1200&q=80"

// 別の画像に変更（Unsplash でコーヒー関連を検索 → フォトID をコピー）
src="https://images.unsplash.com/photo-XXXXX?w=1200&q=80"
```

参考: [Unsplash Coffee Searches](https://unsplash.com/napi/search/photos?query=coffee)

### カラーを変更したい

[tailwind.config.ts](tailwind.config.ts) を編集:

```ts
theme: {
  extend: {
    colors: {
      coffee: {
        darkBrown: '#4B3621',    // ← メイン色
        lightBrown: '#6B4423',   // ← ホバー時など
        beige: '#D4B896',        // ← ボタンなど
        lightBeige: '#F5EFE4',   // ← 背景など
      },
    },
  },
},
```

その後、`npm run dev` で開発サーバーを再起動。

### セクションを追加したい

1. **新しいコンポーネントを作成**

```tsx
// src/components/BlogSection.tsx
export default function BlogSection() {
  return (
    <section id="blog" className="...">
      <h2>Blog</h2>
      {/* ... */}
    </section>
  );
}
```

2. **page.tsx に import して追加**

```tsx
// src/app/page.tsx
import BlogSection from '@/components/BlogSection';

export default function Home() {
  return (
    <main>
      <Header />
      <HeroSection />
      <MenuHighlights />
      <BlogSection />  {/* ← ここに追加 */}
      <ComingSoonSection />
      <ShopInfo />
      <Footer />
    </main>
  );
}
```

### リンクやフォームを追加したい

```tsx
// 内部リンク
<a href="#menu">メニュー</a>

// 外部リンク
<a href="https://example.com" target="_blank" rel="noopener noreferrer">
  Link
</a>

// フォーム（入力）
<input
  type="email"
  placeholder="メールアドレス"
  className="px-4 py-3 rounded-lg border border-coffee-beige"
/>

// ボタン
<button className="px-6 py-3 bg-coffee-darkBrown text-white rounded-lg">
  Send
</button>
```

## テストと検証

### 型チェック

```bash
npm run type-check
```

エラーがないことを確認。

### ビルドテスト

```bash
npm run build
```

ビルド成功を確認。エラー表示時は修正。

### レスポンシブテスト

開発サーバーで以下をテスト:
1. デスクトップ表示（1920px 以上）
2. タブレット表示（768px）
3. モバイル表示（375px）

ブラウザのデベロッパーツール → デバイスモードで確認。

### パフォーマンス測定

```bash
npm run build
npm start
```

その後、Google LighthouseGoogle PageSpeed Insights で測定。

## Git ワークフロー

### ブランチ命名規則

```bash
# 新機能追加
git checkout -b feature/menu-redesign

# バグ修正
git checkout -b fix/responsive-bug

# ドキュメント更新
git checkout -b docs/update-readme
```

### コミットメッセージ

```bash
# 例
git commit -m "[feat] Add blog section"
git commit -m "[fix] Fix mobile menu closing"
git commit -m "[docs] Update installation guide"
git commit -m "[style] Adjust button colors"
```

### プッシュとプルリクエスト

```bash
git push origin feature/menu-redesign
# → GitHub で PR を作成
# → レビュー → マージ
```

## トラブルシューティング

### 開発サーバーが起動しない

```bash
# npm cache を削除
npm cache clean --force

# node_modules を削除して再インストール
rm -rf node_modules package-lock.json
npm install

# 開発サーバーを再起動
npm run dev
```

### 画像が表示されない

- Unsplash のフォトIDが正しいか確認
- ネットワーク接続を確認
- ブラウザのコンソールでエラーメッセージを確認

### Tailwind CSS が反映されない

```bash
# キャッシュをクリア
rm -rf .next

# 開発サーバーを再起動
npm run dev
```

### 型エラー

```bash
npm run type-check
```

エラーメッセージを確認して、型定義を修正。

## リソース

- [Next.js ドキュメント](https://nextjs.org/docs)
- [Tailwind CSS ドキュメント](https://tailwindcss.com/docs)
- [Lucide Icons](https://lucide.dev)
- [Unsplash API](https://unsplash.com/api)

---

不明な点は、このドキュメントやコード内のコメントを参照、または開発チームに相談してください。
