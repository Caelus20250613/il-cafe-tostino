/**
 * 商品データの型定義とサンプルデータ
 */

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number; // 100g単位の価格
  weight: number; // グラム
  flavor?: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'gret',
    name: 'グレッラ',
    description: 'グレッラの豆を自家焙煎。爽やかな香りが特徴。',
    price: 528,
    weight: 100,
    flavor: 'ライト',
  },
  {
    id: 'colombia',
    name: 'コロンビア',
    description: 'コロンビア産の厳選豆。香り高く、深い味わい。',
    price: 437,
    weight: 100,
    flavor: 'ミディアム',
  },
  {
    id: 'blue-mountain-blend',
    name: 'ブルーマウンテンブレンド',
    description: 'ブルーマウンテンを贅沢にブレンド。気品のある香り。',
    price: 637,
    weight: 100,
    flavor: 'ダーク',
  },
  {
    id: 'brazil-santos',
    name: 'ブラジル・サントス',
    description: 'ブラジル産の最高級豆。まろやかで飲みやすい。',
    price: 437,
    weight: 100,
    flavor: 'ミディアム',
  },
  {
    id: 'original-blend',
    name: 'オリジナル・ブレンド',
    description: '厳選した豆をブレンド。トスティーノの代表的な一品。',
    price: 437,
    weight: 100,
    flavor: 'ミディアム',
  },
  {
    id: 'kilimanjaro',
    name: 'キリマンジャロ',
    description: 'タンザニア産の豆。爽やかな酸味とコク。',
    price: 578,
    weight: 100,
    flavor: 'ライト',
  },
  {
    id: 'ice-coffee',
    name: 'アイスコーヒー用ブレンド',
    description: 'アイスコーヒーに最適なブレンド。冷めても美味しい。',
    price: 478,
    weight: 100,
    flavor: 'ダーク',
  },
  {
    id: 'asaki-blend',
    name: '浅焼きブレンド',
    description: '浅く焙煎した爽やかなブレンド。朝におすすめ。',
    price: 437,
    weight: 100,
    flavor: 'ライト',
  },
];

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  createdAt: Date;
  customerInfo: {
    name: string;
    email: string;
    phone: string;
    address: string;
  };
}
