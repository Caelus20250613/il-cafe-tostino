"use client";

import { X, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function Toast() {
  const { toasts, dismissToast } = useCart();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2 pointer-events-none">
      {toasts.map(toast => (
        <div
          key={toast.id}
          className="flex items-center gap-3 bg-primary text-white px-4 py-3 rounded-lg shadow-xl max-w-xs pointer-events-auto animate-fade-in-up"
        >
          <ShoppingBag size={16} className="flex-shrink-0 text-accent" />
          <p className="text-sm flex-1 leading-snug">{toast.message}</p>
          <button
            onClick={() => dismissToast(toast.id)}
            className="p-1 hover:text-accent transition-colors flex-shrink-0"
            aria-label="閉じる"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
