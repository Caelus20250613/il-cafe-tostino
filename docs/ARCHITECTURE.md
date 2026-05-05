# Architecture

## システムアーキテクチャ

### 高レベル図

```
┌─────────────────────────────────────────────────────────┐
│                   ブラウザ (クライアント)                      │
│  ┌──────────────────────────────────────────────────────┐ │
│  │  React コンポーネント (Next.js App Router)          │ │
│  │  ┌────────┐ ┌────────┐ ┌─────────┐ ┌─────────────┐ │ │
│  │  │ Header │ │ Hero   │ │ Menu    │ │ComingSoon   │ │ │
│  │  │        │ │Section │ │         │ │             │ │ │
│  │  └────────┘ └────────┘ └─────────┘ └─────────────┘ │ │
│  │  ┌────────────────────────────────────────────────┐ │ │
│  │  │  ShopInfo (Google Maps統合)                   │ │ │
│  │  └────────────────────────────────────────────────┘ │ │
│  │  ┌────────────────────────────────────────────────┐ │ │
│  │  │             Footer                           │ │ │
│  │  └────────────────────────────────────────────────┘ │ │
│  └──────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
         │
         │ (HTTP リクエスト)
         ▼
┌─────────────────────────────────────────────────────────┐
│         Next.js サーバー (App Router)                    │
│                                                         │
│  ・SSG (Static Site Generation)                       │
│  ・メタデータ生成 (SEO)                                 │
│  ・画像最適化プロキシ                                    │
└─────────────────────────────────────────────────────────┘
         │
         │ (外部API)
         ├─────────────────────────────────┐
         ▼                                 ▼
┌──────────────────────┐    ┌──────────────────────┐
│   Google Fonts API   │    │   Unsplash API       │
│  (フォント配信)       │    │  (画像配信)          │
└──────────────────────┘    └──────────────────────┘
```

## データフロー

### ページ読み込みフロー

```
1. ユーザーがサイトにアクセス
   ↓
2. Next.js がホームページ (page.tsx) を読み込み
   ↓
3. メタデータを生成（SEO最適化）
   ↓
4. 各コンポーネントをサーバーサイドでレンダリング
   ↓
5. Tailwind CSS がスタイルを注入
   ↓
6. Google Fonts を読み込み
   ↓
7. Unsplash から画像を動的に読み込み
   ↓
8. ページが完全にレンダリング（ユーザーに表示）
```

### インタラクションフロー

```
クライアント側のインタラクション:
  
  ナビゲーション
  ├─ Header の Menu / Access / Coming Soon クリック
  │   ↓
  │  スムーススクロール（#menu, #access, #coming-soon）
  │   ↓
  │  該当セクションへジャンプ
  
  モバイルメニュー
  ├─ ハンバーガーアイコンクリック
  │   ↓
  │  useState でメニュー開閉状態を管理
  │   ↓
  │  CSS で表示/非表示を制御
  
  フォーム（Coming Soon セクション）
  ├─ メールアドレス入力
  │   ↓
  │  「登録する」ボタンクリック
  │   ↓
  │  (将来) API呼び出しでニュースレター登録
```

## コンポーネント構成

### ディレクトリ構成

```
src/
├── app/
│   ├── layout.tsx         ← グローバルレイアウト & メタデータ
│   ├── page.tsx           ← ホームページ（全コンポーネント統合）
│   └── globals.css        ← グローバルスタイル
│
└── components/
    ├── Header.tsx         ← ナビゲーション（スティッキー）
    ├── HeroSection.tsx    ← ビジュアルメイン
    ├── MenuHighlights.tsx ← メニュー3項目
    ├── ComingSoonSection.tsx ← オンラインストア告知
    ├── ShopInfo.tsx       ← 店舗情報 & Google Maps
    └── Footer.tsx         ← フッター
```

### コンポーネント依存関係

```
Home (page.tsx)
  ├─ Header (スティッキー)
  │   └─ Lucide React Icons
  ├─ HeroSection
  │   └─ Next.js Image (Unsplash)
  ├─ MenuHighlights
  │   └─ Next.js Image (Unsplash)
  │   └─ Lucide React Icons
  ├─ ComingSoonSection
  │   └─ Lucide React Icons
  ├─ ShopInfo
  │   ├─ Lucide React Icons
  │   └─ Google Maps iframe
  └─ Footer
      └─ Lucide React Icons
```

## 技術的特徴

### サーバーサイド処理
- **SSG (Static Site Generation)**: ビルド時に静的HTMLを生成 → キャッシュで高速配信
- **メタデータ**: SEO最適化（OpenGraph, Canonical URLs）
- **Image Optimization**: Next.js が画像を自動的に最適化（WebP, 遅延読み込み）

### クライアントサイド処理
- **'use client' コンポーネント**: 
  - `Header.tsx` - モバイルメニュー開閉（useState）
  - その他は必要に応じて
- **スムーススクロール**: `scroll-behavior: smooth` (CSS)
- **レスポンシブ設計**: Tailwind CSS ブレークポイント（sm, md, lg）

### スタイリング戦略
1. **Tailwind CSS** - ユーティリティクラス
2. **カスタムカラー** - `tailwind.config.ts` で一元管理
3. **Google Fonts** - `next/head` で事前接続（高速化）
4. **グローバルCSS** - `globals.css` で基本スタイル + カスタム

## パフォーマンス最適化

### 画像最適化
```
Unsplash → Next.js Image コンポーネント
  ↓
  自動的に以下を実行:
  - WebP/AVIF 形式に変換
  - レスポンシブサイズ調整
  - Lazy loading (遅延読み込み)
  - LCP (Largest Contentful Paint) 改善
```

### フォント最適化
```
Google Fonts (Zen Maru Gothic, Playfair Display)
  ↓
  preconnect で DNS look-up 削減
  ↓
  font-display: swap で FOUT 最小化
```

### キャッシング戦略
```
Vercel CDN:
  ・静的資産: 無期限キャッシュ
  ・ページ: ISR (Incremental Static Regeneration) 対応可
```

## セキュリティ

- ✅ Next.js による自動セキュリティヘッダー
- ✅ `next/image` による XSS 対策
- ✅ CSP (Content Security Policy) 対応
- ✅ HTTPS 強制（ホスティング時）

## スケーラビリティ

### 現在の設計
- **スタティックサイト**: キャッシュ効率が高い
- **新しいセクション追加**: コンポーネント追加 → page.tsx に import + レンダリング

### 将来の拡張例
```
1. ブログ追加
   └─ src/app/blog/[slug]/page.tsx (動的ルート)

2. API 統合（オンラインストア）
   └─ src/app/api/orders/route.ts

3. データベース
   └─ Supabase / Firebase
```

## デバッグ・開発

### 開発モード
```bash
npm run dev
```
- Fast Refresh（ファイル変更時の即座の更新）
- ブラウザコンソールでエラー表示
- Next.js dev server でホットリロード

### 本番ビルド
```bash
npm run build
npm start
```
- 最適化済みの本番HTMLを生成
- パフォーマンス測定（Core Web Vitals）

## 監視・分析（推奨）

導入検討:
- **Vercel Analytics** - Core Web Vitals 監視
- **Google Analytics** - ユーザー行動分析
- **Sentry** - エラートラッキング

---

**図表は Markdown で簡易的に表現しています。実際の詳細図表の追加を検討してください。**
