/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Star, Flame, Eye, Plus } from "lucide-react";
import { Product } from "../types";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
  key?: React.Key;
}

export default function ProductCard({ product, onAddToCart, onQuickView }: ProductCardProps) {
  return (
    <div 
      id={`product-card-${product.id}`}
      className="group relative bg-white border border-red-100/60 rounded-2xl overflow-hidden hover:border-red-200 hover:shadow-xs transition-all duration-300 flex flex-col h-full"
    >
      {/* Upper Badges & Image Banner */}
      <div className="relative aspect-square bg-slate-50 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        
        {/* Absolute Ribbon labels */}
        <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-10">
          {product.isBestSeller && (
            <span className="bg-red-600 text-white font-bold text-[8px] uppercase tracking-widest px-2.5 py-1 rounded">
              BEST SELLER
            </span>
          )}
          <span className="bg-white border border-red-100 text-red-650 font-bold text-[8px] px-2.5 py-1 rounded tracking-widest uppercase shadow-2xs">
            {product.category}
          </span>
        </div>

        {/* Spiciness Level meter */}
        {product.spiciness > 0 && (
          <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-sm border border-red-100/60 flex items-center gap-1 z-10">
            {Array.from({ length: product.spiciness }).map((_, idx) => (
              <Flame key={idx} className="w-3.5 h-3.5 text-red-600 fill-red-600" />
            ))}
            <span className="text-[8px] text-red-600 font-bold tracking-widest uppercase">SPICY</span>
          </div>
        )}

        {/* Hover Fast Actions overlay */}
        <div className="absolute inset-0 bg-red-950/10 opacity-0 group-hover:opacity-100 transition-opacity duration-350 flex items-center justify-center gap-2 z-10">
          <button
            id={`quickview-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="p-3 bg-white hover:bg-neutral-900 text-red-600 hover:text-white rounded-full transition-all duration-200 shadow-sm cursor-pointer"
            title="Ingredients & Spec Details"
          >
            <Eye className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Primary Detail content */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          {/* Stars & Reviews summary */}
          <div className="flex items-center space-x-1.5 mb-2.5">
            <div className="flex text-red-600">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  className={`w-3.5 h-3.5 ${
                    idx < Math.floor(product.rating) ? "fill-red-600 text-red-600" : "text-neutral-200"
                  }`}
                />
              ))}
            </div>
            <span className="text-[10px] text-slate-400 font-bold">
              ({product.reviewCount})
            </span>
          </div>

          <h3 className="text-sm font-bold uppercase text-slate-900 mb-1 group-hover:text-red-600 transition-colors duration-200 leading-snug">
            {product.name}
          </h3>
          
          <p className="text-red-600 font-medium text-[11px] italic tracking-wide mb-2">
            {product.tagline}
          </p>
          
          <p className="text-slate-500 text-xs line-clamp-2 leading-relaxed mb-4">
            {product.description}
          </p>
        </div>

        <div className="border-t border-red-50 pt-4 flex items-center justify-between mt-auto">
          <div>
            <span className="text-[8px] text-slate-400 font-black uppercase tracking-widest block">Standard 350g</span>
            <span className="text-red-600 font-bold text-base block">
              ${product.price.toFixed(2)}
            </span>
          </div>
          
          <button
            id={`add-to-cart-${product.id}`}
            onClick={() => onAddToCart(product)}
            className="flex items-center gap-1 bg-red-600 text-white font-bold py-2.5 px-4 rounded-full uppercase tracking-widest text-[9px] hover:bg-red-700 transition-colors duration-300 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </div>
  );
}
