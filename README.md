# Il Cafe Tostino - ウェブサイト

徳島県徳島市にある個人経営カフェ「イルカフェ・トスティーノ」のウェブサイト。

## 概要

こだわりのコーヒーと手作りサンドイッチを提供するカフェのオンラインプレゼンス。店舗情報の発信と、来年から開始予定の「コーヒー豆通信販売」への期待感を醸成します。

## 機能

- ✨ **ヒーローセクション** - 店舗の雰囲気と価値提案を視覚的に伝達
- ☕ **メニュー紹介** - コーヒー、サンドイッチ、焼き菓子の3つのハイライト
- 📰 **Coming Soon** - 2026年開始予定のオンラインストアの告知
- 🗺️ **アクセス情報** - Google Maps統合、営業時間、連絡先
- 📱 **レスポンシブ対応** - モバイル・タブレット・デスクトップで最適化

## 技術スタック

```
Frontend Framework:  Next.js 14 (App Router)
Styling:           Tailwind CSS
Icons:             Lucide React
Fonts:             Google Fonts (Zen Maru Gothic, Playfair Display)
Image Optimization: Next.js Image component
```

## セットアップ

### 前提条件
- Node.js 18+ 
- npm / pnpm / yarn

### インストール

```bash
# 依存関係をインストール
npm install

# 開発サーバーを起動
npm run dev
```

開発サーバーは `http://localhost:3000` で起動します。

### ビルド

```bash
# 本番用にビルド
npm run build

# ビルド済みのサイトを起動
npm start
```

### 型チェック

```bash
npm run type-check
```

## プロジェクト構成

```
src/
├── app/
│   ├── layout.tsx          # メタデータと全体レイアウト
│   ├── page.tsx            # ホームページ（メインコンテンツ）
│   └── globals.css         # グローバルスタイル
├── components/
│   ├── Header.tsx          # ヘッダーと固定ナビゲーション
│   ├── HeroSection.tsx     # メインビジュアルセクション
│   ├── MenuHighlights.tsx  # メニュー3項目の表示
│   ├── ComingSoonSection.tsx # オンラインストア告知
│   ├── ShopInfo.tsx        # 店舗情報とマップ
│   └── Footer.tsx          # フッター
public/                     # 静的アセット
```

## カラーパレット

| 要素 | 色 | HEXコード |
|------|-----|---------|
| メイン（ダークブラウン） | 焙煎豆 | #4B3621 |
| ライトブラウン | アクセント | #6B4423 |
| ベージュ | パンの焼き色 | #D4B896 |
| ライトベージュ | 背景 | #F5EFE4 |

## デザイン特性

- **テーマ**: "Coffee & Bread Aroma" - 焙煎の香りが漂ってくるような本格的かつアットホームな雰囲気
- **ビジュアル**: Unsplashのハイクオリティ画像を活用し、シズル感を強調
- **フォント**: 
  - 見出し: Playfair Display（セリフ、エレガント）
  - 本文: Zen Maru Gothic（親しみやすい）
- **モバイル**: タッチフレンドリーなボタン、読みやすなサイズ設計

## 主要コンポーネント解説

### Header (src/components/Header.tsx)
- スティッキーな固定ナビゲーション
- デスクトップ用ナビゲーションメニュー
- モバイル用ハンバーガーメニュー
- Coming Soon バッジでオンラインストアへの注目を促進

### HeroSection (src/components/HeroSection.tsx)
- 大型背景画像（Unsplash）
- 半透明オーバーレイで読みやすさを確保
- 店舗の価値提案を簡潔に表現
- CTA（メニューを見るボタン）で次のセクションへナビゲート

### MenuHighlights (src/components/MenuHighlights.tsx)
- 3つの主要メニュー項目（コーヒー、サンドイッチ、焼き菓子）
- アイコン+画像+テキストの構成
- グリッドレイアウトでレスポンシブ対応

### ComingSoonSection (src/components/ComingSoonSection.tsx)
- オンラインストア開始の告知
- メールニュースレター登録フォーム
- 視覚的な強調（背景色、バッジ）

### ShopInfo (src/components/ShopInfo.tsx)
- Google Maps埋め込み
- 店舗情報（住所、営業時間、電話、SNS）
- アイコンによる視覚的な整理

### Footer (src/components/Footer.tsx)
- ブランド情報
- クイックリンク
- SNS リンク
- コピーライト

## カスタマイズガイド

### テキストの変更
各コンポーネントの `title`, `description`, `placeholder` などの文字列を直接編集できます。

### 画像の変更
```tsx
// Unsplashから別の画像を使用する場合
src="https://images.unsplash.com/photo-YOUR_PHOTO_ID?w=SIZE&q=80"
```

### カラーの変更
[tailwind.config.ts](tailwind.config.ts) の `colors.coffee` セクションを更新：
```ts
coffee: {
  darkBrown: '#YOUR_COLOR',
  // その他...
}
```

### 営業時間やアドレスの変更
各コンポーネントのハードコードされた情報を更新するか、環境変数化を検討。

## デプロイメント

### Vercelへのデプロイ（推奨）

```bash
npm i -g vercel
vercel
```

### 他のホスティングサービス

```bash
npm run build
# `out` フォルダをホストする
```

## パフォーマンス最適化

- ✅ Next.js Image コンポーネント（自動最適化）
- ✅ Tailwind CSS（本番用にpurge済み）
- ✅ Google Fontsの事前接続（preconnect）
- ✅ Lazy loading（iframe）

## ブラウザ対応

- Chrome（最新）
- Firefox（最新）
- Safari（最新）
- Edge（最新）
- モバイルブラウザ（iOS Safari、Chrome Android）

## SEO最適化

- 日本語メタデータ
- Open Graph タグ
- 構造化マークアップ対応
- モバイルファーストデザイン

## 今後の拡張予定

- [ ] ブログセクション（コーヒー知識、新商品情報）
- [ ] オンラインストア統合
- [ ] 予約・注文システム
- [ ] 多言語対応
- [ ] SNS投稿の自動埋め込み

## 開発者向けメモ

### コンポーネント設計
- `'use client'` ディレクティブで必要なコンポーネントのみクライアントサイド化
- ビジュアル的な側面（ホバー、モバイルメニュー開閉）をクライアント処理
- データ表示部分はサーバーサイド可能

### スタイリング戦略
- Tailwind CSS のユーティリティクラスを活用
- カスタムカラーは設定ファイル（tailwind.config.ts）に集約
- レスポンシブブレークポイント（sm:, md:, lg:）で段階的デザイン

### イメージ管理
- Unsplash APIを活用（無料、商用利用可）
- Next.js Image コンポーネントで自動最適化
- `alt` テキストでアクセシビリティを確保

## ライセンス

© 2025 Il Cafe Tostino. All rights reserved.

## サポート

質問や問題が発生した場合は、GitHub Issuesにてご報告ください。
