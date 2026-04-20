'use client';

import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import Link from 'next/link';
import { products } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { RoastLevel } from '@/types';
import { STORE_CONFIG } from '@/config/store';

const ROAST_FILTERS: { label: string; value: RoastLevel | 'all' }[] = [
  { label: 'すべて', value: 'all' },
  { label: '浅煎り', value: 'light' },
  { label: '中煎り', value: 'medium' },
  { label: '中深煎り', value: 'medium-dark' },
  { label: '深煎り', value: 'dark' },
];

const ROAST_DOT_COLOR: Record<RoastLevel, string> = {
  light: 'bg-amber-300',
  medium: 'bg-amber-500',
  'medium-dark': 'bg-amber-700',
  dark: 'bg-stone-800',
};

export default function OnlineStore() {
  const { cart, addToCart, removeFromCart, updateQuantity, totalAmount } = useCart();
  const [activeFilter, setActiveFilter] = useState<RoastLevel | 'all'>('all');
  const [selectedGrams, setSelectedGrams] = useState<Record<number, number>>({});

  const subtotal = totalAmount;
  const shipping = subtotal >= STORE_CONFIG.shipping.freeThreshold ? 0 : STORE_CONFIG.shipping.fee;
  const total = subtotal + shipping;

  const filteredProducts =
    activeFilter === 'all' ? products : products.filter(p => p.roastLevel === activeFilter);

  const getSelectedGrams = (productId: number, defaultGrams: number) =>
    selectedGrams[productId] ?? defaultGrams;

  const handleAddToCart = (product: (typeof products)[0]) => {
    const grams = getSelectedGrams(product.id, product.gramOptions[0].grams);
    addToCart(product, grams);
  };

  return (
    <>
      {/* ページヘッダー */}
      <div className="bg-primary text-white pt-32 pb-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-4">Online Store</h2>
          <p className="text-gray-400 text-sm sm:text-base">
            自家焙煎のこだわりコーヒー豆を、ご自宅までお届けします。
          </p>
        </div>
      </div>

      {/* 焙煎度フィルター */}
      <div className="bg-white border-b border-gray-100 sticky top-[64px] z-40">
        <div className="max-w-6xl mx-auto px-4 py-4 flex gap-2 overflow-x-auto">
          {ROAST_FILTERS.map(filter => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-medium transition-all ${
                activeFilter === filter.value
                  ? 'bg-primary text-white shadow-sm'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      <section className="bg-background-main py-16 sm:py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-4 gap-8">

            {/* 商品一覧 */}
            <div className="lg:col-span-3">
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map(product => {
                  const selectedG = getSelectedGrams(product.id, product.gramOptions[0].grams);
                  const selectedOption =
                    product.gramOptions.find(o => o.grams === selectedG) ?? product.gramOptions[0];

                  return (
                    <div
                      key={product.id}
                      className="bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition border border-gray-50 flex flex-col"
                    >
                      {/* バッジ */}
                      {product.badge && (
                        <span className="inline-block self-start text-[10px] font-bold tracking-wider uppercase bg-accent text-white px-2 py-0.5 rounded mb-3">
                          {product.badge}
                        </span>
                      )}

                      {/* 商品画像 */}
                      <div className="w-full h-36 rounded-lg mb-4 overflow-hidden flex-shrink-0">
                        {product.image ? (
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-primary/80 to-secondary flex items-center justify-center">
                            <span className="text-white text-2xl">☕</span>
                          </div>
                        )}
                      </div>

                      {/* 産地 + 焙煎度 */}
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-bold text-accent tracking-wider uppercase">
                          {product.origin}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <span
                            className={`inline-block w-2 h-2 rounded-full ${ROAST_DOT_COLOR[product.roastLevel]}`}
                          />
                          <span className="text-[10px] text-text-muted">{product.roastLabel}</span>
                        </span>
                      </div>

                      <h3 className="font-heading text-base text-secondary font-bold mb-1 leading-snug">
                        {product.name}
                      </h3>
                      <p className="text-text-secondary text-xs mb-3 leading-relaxed line-clamp-2 flex-1">
                        {product.description}
                      </p>

                      {/* グラム選択 */}
                      <div className="flex gap-1.5 mb-3">
                        {product.gramOptions.map(option => (
                          <button
                            key={option.grams}
                            onClick={() =>
                              setSelectedGrams(prev => ({ ...prev, [product.id]: option.grams }))
                            }
                            className={`flex-1 py-1.5 rounded text-xs font-medium border transition ${
                              selectedG === option.grams
                                ? 'border-primary bg-primary text-white'
                                : 'border-gray-200 text-gray-600 hover:border-gray-400'
                            }`}
                          >
                            {option.grams}g
                          </button>
                        ))}
                      </div>

                      {/* 価格 */}
                      <p className="text-xl text-secondary font-bold mb-3">
                        ¥{selectedOption.price.toLocaleString()}
                        <span className="text-xs font-normal text-text-muted ml-1">（税込）</span>
                      </p>

                      {/* カートに追加 */}
                      <button
                        onClick={() => handleAddToCart(product)}
                        className="w-full px-4 py-2.5 bg-primary text-white rounded-lg hover:bg-primary-dark transition font-bold text-sm"
                      >
                        カートに追加
                      </button>
                    </div>
                  );
                })}
              </div>

              {filteredProducts.length === 0 && (
                <div className="text-center py-24 text-text-muted">
                  <p className="text-lg mb-3">該当する商品がありません</p>
                  <button
                    onClick={() => setActiveFilter('all')}
                    className="text-sm text-accent underline hover:text-primary"
                  >
                    すべて表示
                  </button>
                </div>
              )}
            </div>

            {/* カートサマリー（デスクトップ常時表示） */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl p-6 sticky top-32 shadow-sm border border-gray-100">
                <h3 className="font-heading text-xl text-secondary font-bold mb-6">
                  ショッピングカート
                </h3>

                {cart.length === 0 ? (
                  <p className="text-text-secondary text-center py-8 text-sm">
                    カートに商品がありません
                  </p>
                ) : (
                  <>
                    <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                      {cart.map(item => (
                        <div key={item.cartId} className="bg-gray-50 p-3 rounded-lg">
                          <div className="flex justify-between items-start mb-1">
                            <h4 className="font-bold text-secondary text-sm leading-tight flex-1 pr-2">
                              {item.name}
                            </h4>
                            <button
                              onClick={() => removeFromCart(item.cartId)}
                              className="text-gray-400 hover:text-red-500 text-xs flex-shrink-0"
                            >
                              削除
                            </button>
                          </div>
                          <p className="text-xs text-text-muted mb-2">{item.grams}g</p>

                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() => updateQuantity(item.cartId, -1)}
                                className="p-1 hover:bg-gray-200 rounded"
                              >
                                <Minus size={12} />
                              </button>
                              <span className="w-6 text-center text-sm">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.cartId, 1)}
                                className="p-1 hover:bg-gray-200 rounded"
                              >
                                <Plus size={12} />
                              </button>
                            </div>
                            <p className="font-bold text-sm">
                              ¥{(item.price * item.quantity).toLocaleString()}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* 金額サマリー */}
                    <div className="bg-gray-50 p-4 rounded-lg mb-4 text-sm">
                      <div className="flex justify-between mb-2">
                        <span>小計</span>
                        <span className="font-bold">¥{subtotal.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between mb-2">
                        <span>送料</span>
                        <span className="font-bold">
                          {shipping === 0 ? '無料' : `¥${shipping.toLocaleString()}`}
                        </span>
                      </div>
                      {subtotal > 0 && subtotal < 5000 && (
                        <p className="text-xs text-accent mt-1">
                          あと¥{(STORE_CONFIG.shipping.freeThreshold - subtotal).toLocaleString()}で送料無料
                        </p>
                      )}
                      <div className="border-t border-gray-200 pt-3 mt-3 flex justify-between">
                        <span className="font-bold">合計</span>
                        <span className="text-xl font-bold text-secondary">
                          ¥{total.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <Link
                      href="/store/checkout"
                      className="block w-full text-center px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition font-bold text-sm"
                    >
                      注文に進む
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
