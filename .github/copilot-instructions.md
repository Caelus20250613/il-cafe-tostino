# Il Cafe Tostino ウェブサイト - AI コーディング指示書

徳島県のカフェ「イルカフェ・トスティーノ」のウェブサイトで作業するAIコーディングエージェント向けガイドです。

## プロジェクト概要

| 項目 | 内容 |
|------|------|
| **名称** | Il Cafe Tostino Website |
| **目的** | カフェの魅力発信 + 2026年のオンラインストア告知 |
| **スタック** | Next.js 14 + React + Tailwind CSS + TypeScript |
| **主要ユーザー** | 来店検討客、既存顧客 |

## クイックスタート

### インストール & 起動

```bash
npm install
npm run dev  # http://localhost:3000 で起動
```

### ビルド・本番環境

```bash
npm run build
npm start
```

### 型チェック

```bash
npm run type-check
```

## アーキテクチャ（重要）

### ディレクトリ構成

```
src/
├── app/
│   ├── layout.tsx         # グローバルメタデータ、Google Fonts 読み込み
│   ├── page.tsx           # ホームページ（全コンポーネント統合）
│   └── globals.css        # グローバルスタイル
│
└── components/            # ビジュアル・インタラクティブコンポーネント
    ├── Header.tsx         # ナビゲーション（モバイル対応）
    ├── HeroSection.tsx    # メインビジュアル
    ├── MenuHighlights.tsx # メニュー3項目
    ├── ComingSoonSection.tsx # オンラインストア告知
    ├── ShopInfo.tsx       # 店舗情報 & Google Maps
    └── Footer.tsx         # フッター
```

### コンポーネント設計原則

1. **'use client' の使用** - インタラクティブな機能（状態、イベント）が必要なコンポーネントのみ
   - `Header.tsx` - モバイルメニュー開閉（useState）
   - その他は基本的に Server Component

2. **Props の型定義** - `interface Props` を明示的に定義
   ```tsx
   interface Props {
     title: string;
     onClose?: () => void;
   }
   ```

3. **Next.js Image コンポーネント** - 全ての画像に使用（自動最適化）
   ```tsx
   import Image from 'next/image';
   <Image src="..." alt="..." fill className="object-cover" />
   ```

### パーツの配置フロー

```
page.tsx
  ├─ Header（スティッキー）
  ├─ HeroSection（#id: 無し）
  ├─ MenuHighlights（#id: menu）
  ├─ ComingSoonSection（#id: coming-soon）
  ├─ ShopInfo（#id: access）
  └─ Footer（#id: 無し）
```

**注意**: セクションは `id` を持つため、ナビゲーションリンクでスムーススクロール可能。

## コーディング規約

### ファイル・フォルダ命名

| 対象 | 規則 | 例 |
|------|------|-----|
| コンポーネント | PascalCase | `Header.tsx` |
| ユーティリティ | camelCase | `helpers.ts` |
| フォルダ | kebab-case | `src/components/` |

### コンポーネントテンプレート

#### クライアントコンポーネント

```tsx
'use client';

import { useState } from 'react';

interface Props {
  title: string;
}

export default function MyComponent({ title }: Props) {
  const [state, setState] = useState(false);
  
  return (
    <div>
      <h2>{title}</h2>
    </div>
  );
}
```

#### サーバーコンポーネント

```tsx
interface Props {
  text: string;
}

export default function StaticComponent({ text }: Props) {
  return <div>{text}</div>;
}
```

### Tailwind CSS パターン

#### よく使うクラス

```tsx
// 色（カスタムカラー）
text-coffee-darkBrown      // メイン色 (#4B3621)
bg-coffee-lightBeige       // 背景 (#F5EFE4)
border-coffee-beige        // ボーダー (#D4B896)
hover:bg-coffee-lightBrown // ホバー

// レイアウト
max-w-6xl mx-auto          // コンテナ幅制限 + 中央揃え
px-4 sm:px-6               // レスポンシブパディング
grid md:grid-cols-3 gap-8  // 3列グリッド（md以上）
flex items-center          // フレックス中央揃え

// テキスト
font-serif text-3xl        // セリフ + 大きいサイズ
text-gray-700              // グレーテキスト
text-center                // 中央揃え

// 視覚効果
shadow-md hover:shadow-lg   // シャドウ + ホバー効果
rounded-lg                 // 角丸
rounded-full               // 完全な円（ボタン用）
transition                 // スムーズなアニメーション
```

#### 実装例

```tsx
<section className="bg-white py-16 sm:py-24 px-4">
  <div className="max-w-6xl mx-auto">
    <h2 className="font-serif text-3xl text-center text-coffee-darkBrown mb-12 font-bold">
      Menu
    </h2>
    <div className="grid md:grid-cols-3 gap-8">
      <div className="bg-coffee-lightBeige rounded-lg p-6 shadow-md hover:shadow-lg transition">
        Content
      </div>
    </div>
  </div>
</section>
```

### JSDoc コメント

パブリック関数・コンポーネントには JSDoc を記載:

```tsx
/**
 * ユーザー情報を取得する
 * @param userId - ユーザーID
 * @returns Promise<User>
 */
async function fetchUser(userId: string): Promise<User> {
  // ...
}
```

## 重要な設定ファイル

### tailwind.config.ts - カラー定義

```ts
colors: {
  coffee: {
    darkBrown: '#4B3621',    // 焙煎豆のダークブラウン
    lightBrown: '#6B4423',   // ホバー・アクセント
    beige: '#D4B896',        // パンの焼き色ゴールデンベージュ
    lightBeige: '#F5EFE4',   // 背景のオフホワイト
  },
}
```

**カラーを変更する場合**: 必ずここで変更してください。

### next.config.js - 画像設定

```js
images: {
  remotePatterns: [
    { protocol: 'https', hostname: 'images.unsplash.com' },
  ],
}
```

Unsplash 以外の画像ホストを追加する場合は、ここにパターンを追加。

### layout.tsx - フォント読み込み

```tsx
<link
  href="https://fonts.googleapis.com/css2?family=Zen+Maru+Gothic:wght@400;500;700&family=Playfair+Display:wght@400;700&display=swap"
  rel="stylesheet"
/>
```

フォントを追加する場合は、ここに URL を追加。

## よく行う編集

### テキスト変更

各コンポーネントで直接編集:

```tsx
// src/components/Header.tsx
<h1 className="...">Il Cafe Tostino</h1>  // ← ここを編集

// src/components/ShopInfo.tsx
<p>徳島県徳島市南昭和町1丁目23</p>  // ← 住所を編集
```

### 画像変更

Unsplash のフォトID を変更:

```tsx
// 現在
src="https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=1200&q=80"

// 別の画像に変更（Unsplash で対応する検索キーワード: coffee, sandwich, cafe）
src="https://images.unsplash.com/photo-XXXXXXXX?w=1200&q=80"
```

### カラー変更

`tailwind.config.ts` を編集:

```ts
coffee: {
  darkBrown: '#NEW_COLOR',  // ← ここを編集
  // ...
}
```

開発サーバーを再起動してから確認。

### セクション追加

1. 新しいコンポーネント作成: `src/components/NewSection.tsx`
2. `src/app/page.tsx` で import して配置

```tsx
import NewSection from '@/components/NewSection';

export default function Home() {
  return (
    <main>
      {/* 既存セクション */}
      <NewSection />  {/* ← ここに追加 */}
    </main>
  );
}
```

## 外部依存関係

| ツール | 用途 | 設定位置 |
|--------|------|---------|
| **Unsplash** | 画像配信 | `next.config.js` の remotePatterns |
| **Google Fonts** | フォント | `src/app/layout.tsx` の <link> |
| **Google Maps** | 店舗位置表示 | `src/components/ShopInfo.tsx` の iframe |
| **Lucide React** | アイコン | 各コンポーネントで `import` |

## Git ワークフロー

### ブランチ命名

```bash
feature/hero-redesign
fix/mobile-menu-bug
docs/update-readme
```

### コミットメッセージ

```bash
[feat] Add blog section
[fix] Fix responsive layout
[docs] Update setup guide
```

## パフォーマンス最適化

| 対策 | 実装箇所 | 効果 |
|------|---------|------|
| **Next.js Image** | コンポーネント内 | 自動 WebP 変換、遅延読み込み |
| **Google Fonts preconnect** | `layout.tsx` | DNS look-up 削減 |
| **SSG (Static)** | ビルド時 | キャッシュ効率化 |
| **Tailwind purge** | `tailwind.config.ts` | CSS ファイルサイズ削減 |

## デバッグ・トラブル対応

### 画像が表示されない
- Unsplash のフォトID が正しいか確認
- `next.config.js` で Unsplash ホストが許可されているか確認
- ブラウザコンソールでエラー確認

### Tailwind CSS が反映されない
```bash
rm -rf .next
npm run dev  # 再起動
```

### 開発サーバーが起動しない
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

## ドキュメント参照

詳細は以下を参照:
- [README.md](../README.md) - プロジェクト全体
- [docs/ARCHITECTURE.md](../docs/ARCHITECTURE.md) - システムアーキテクチャ
- [docs/CONTRIBUTING.md](../docs/CONTRIBUTING.md) - 開発ガイド詳細

---

**最終更新**: 2025-12-12  
**更新者**: AI Copilot  
**次回更新予定**: セクション追加時、依存関係追加時、デプロイメント前
