"use client";

import { ShoppingBag } from 'lucide-react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const { addToCart } = useCart();

    // Helper to determine background gradient based on prototype classes
    const getGradient = (type?: string) => {
        switch (type) {
            case 'original': return 'from-[#8B4513] to-[#A0522D]';
            case 'tostino': return 'from-[#5D3A1A] to-[#8B5A2B]';
            case 'bluemountain': return 'from-[#2C3E50] to-[#4A6278]';
            case 'guatemalan': return 'from-[#5D4E37] to-[#7B6B4F]';
            case 'colombian': return 'from-[#A0522D] to-[#CD853F]';
            case 'brazilian': return 'from-[#4A3728] to-[#6B4423]';
            case 'kilimanjaro': return 'from-[#4A5D23] to-[#6B7E3A]';
            case 'charcoal': return 'from-[#2C2C2C] to-[#4A4A4A]';
            case 'iced': return 'from-[#3498DB] to-[#60A5D8]';
            case 'mandheling': return 'from-[#3D2817] to-[#5C3D26]';
            default: return 'from-gray-400 to-gray-600';
        }
    };

    return (
        <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 relative">
            {product.badge && (
                <span className={`absolute top-4 right-4 text-xs font-bold px-3 py-1.5 rounded-lg text-white z-10 shadow-md ${product.badgeClass === 'premium' ? 'bg-gradient-to-br from-yellow-500 to-amber-600' :
                        product.badgeClass === 'new' ? 'bg-gradient-to-br from-emerald-500 to-teal-600' :
                            'bg-primary'
                    }`}>
                    {product.badge}
                </span>
            )}

            <div className={`h-60 w-full bg-gradient-to-br ${getGradient(product.imageClass)} relative overflow-hidden`}>
                <div className="absolute inset-0 flex items-center justify-center opacity-30 text-6xl group-hover:scale-110 transition-transform duration-500">
                    ☕
                </div>
            </div>

            <div className="p-6">
                <div className="text-xs font-bold text-primary tracking-wider uppercase mb-2">
                    {product.origin}
                </div>
                <h3 className="font-heading text-xl font-bold text-secondary mb-3 line-clamp-1">
                    {product.name}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed mb-4 line-clamp-2 min-h-[44px]">
                    {product.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                    {product.features.map((feature) => (
                        <span key={feature} className="text-xs font-medium px-3 py-1 bg-gray-100 text-gray-500 rounded-full">
                            {feature}
                        </span>
                    ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-baseline gap-1">
                        <span className="font-heading text-2xl font-bold text-secondary">
                            ¥{product.price.toLocaleString()}
                        </span>
                        <span className="text-xs text-gray-400">/ 100g</span>
                    </div>

                    <button
                        onClick={() => addToCart(product, product.gramOptions[0].grams)}
                        className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-lg font-bold text-sm transition-all transform hover:scale-105 active:scale-95 shadow-md hover:shadow-lg"
                    >
                        <ShoppingBag size={18} />
                        カートに追加
                    </button>
                </div>
            </div>
        </div>
    );
}
