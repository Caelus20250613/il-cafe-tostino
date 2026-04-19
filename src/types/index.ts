export type RoastLevel = 'light' | 'medium' | 'medium-dark' | 'dark';

export interface GramOption {
  grams: number;
  price: number;
}

export interface Product {
  id: number;
  name: string;
  origin: string;
  description: string;
  price: number;          // 基本価格（100g）後方互換用
  gramOptions: GramOption[];
  roastLevel: RoastLevel;
  roastLabel: string;
  features: string[];
  badge?: string;
  badgeClass?: string;
  imageClass?: string;
  image?: string;
}

export interface CartItem {
  cartId: string;         // `${productId}-${grams}` で一意
  id: number;
  name: string;
  origin: string;
  grams: number;
  price: number;          // 選択グラムの単価
  quantity: number;
  image?: string;
  imageClass?: string;
}
