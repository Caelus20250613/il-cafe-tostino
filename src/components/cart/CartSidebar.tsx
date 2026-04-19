"use client";

import { X, Trash2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';

export default function CartSidebar() {
  const { cart, removeFromCart, updateQuantity, isCartOpen, closeCart, totalAmount } = useCart();
  const router = useRouter();

  const handleCheckout = () => {
    closeCart();
    router.push('/store/checkout');
  };

  return (
    <>
      {/* オーバーレイ */}
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity z-[60] ${
          isCartOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        onClick={closeCart}
      />

      {/* サイドバー */}
      <aside
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl transform transition-transform duration-300 ease-in-out z-[70] ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* ヘッダー */}
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <h2 className="font-heading text-2xl text-secondary">カート</h2>
            <button
              onClick={closeCart}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              aria-label="閉じる"
            >
              <X size={24} className="text-gray-500" />
            </button>
          </div>

          {/* カートアイテム */}
          <div className="flex-1 overflow-y-auto p-6">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-gray-400 space-y-4">
                <div className="text-6xl">🛒</div>
                <p>カートは空です</p>
              </div>
            ) : (
              <div className="space-y-6">
                {cart.map(item => (
                  <div key={item.cartId} className="flex gap-4">
                    {/* サムネイル */}
                    <div
                      className={`w-20 h-20 rounded-lg flex-shrink-0 relative overflow-hidden ${
                        item.imageClass === 'original'
                          ? 'bg-gradient-to-br from-[#8B4513] to-[#A0522D]'
                          : item.imageClass === 'tostino'
                          ? 'bg-gradient-to-br from-[#5D3A1A] to-[#8B5A2B]'
                          : item.imageClass === 'bluemountain'
                          ? 'bg-gradient-to-br from-[#2C3E50] to-[#4A6278]'
                          : 'bg-gradient-to-br from-gray-300 to-gray-400'
                      }`}
                    >
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center opacity-30 text-2xl">
                          ☕
                        </div>
                      )}
                    </div>

                    <div className="flex-1 space-y-1">
                      <h4 className="font-medium text-secondary line-clamp-2 text-sm">{item.name}</h4>
                      <p className="text-xs text-text-muted">{item.grams}g</p>
                      <p className="font-heading font-bold text-lg">
                        ¥{item.price.toLocaleString()}
                      </p>

                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-1">
                          <button
                            onClick={() => updateQuantity(item.cartId, -1)}
                            className="w-8 h-8 flex items-center justify-center hover:bg-white rounded-md transition-colors font-bold text-gray-500"
                          >
                            -
                          </button>
                          <span className="font-medium w-4 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.cartId, 1)}
                            className="w-8 h-8 flex items-center justify-center hover:bg-white rounded-md transition-colors font-bold text-gray-500"
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.cartId)}
                          className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                          aria-label="削除"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* フッター */}
          <div className="p-6 border-t border-gray-100 bg-gray-50/50">
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-600">合計</span>
              <span className="font-heading text-2xl font-bold text-secondary">
                ¥{totalAmount.toLocaleString()}
              </span>
            </div>
            <button
              onClick={handleCheckout}
              disabled={cart.length === 0}
              className="w-full py-4 bg-primary text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              購入手続きへ
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
