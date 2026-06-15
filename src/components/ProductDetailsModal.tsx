/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { X, Star, Check, Sparkles, Flame, ShieldAlert } from "lucide-react";
import { Product } from "../types";

interface ProductDetailsModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCartWithSize: (
    product: Product, 
    size: "Classic 350g" | "Family 600g" | "Chef Selection 1kg",
    price: number
  ) => void;
}

export default function ProductDetailsModal({ product, onClose, onAddToCartWithSize }: ProductDetailsModalProps) {
  if (!product) return null;

  const [selectedSize, setSelectedSize] = useState<"Classic 350g" | "Family 600g" | "Chef Selection 1kg">("Classic 350g");

  // Recalculates price dynamically as expected by physical weight scale
  const sizeMultiplier = {
    "Classic 350g": 1.0,
    "Family 600g": 1.5,
    "Chef Selection 1kg": 2.2
  };

  const calculatedPrice = product.price * sizeMultiplier[selectedSize];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      {/* Dark overlay with background blur */}
      <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div 
          onClick={onClose}
          className="fixed inset-0 bg-neutral-900/60 transition-opacity backdrop-blur-xs" 
          aria-hidden="true" 
        />

        {/* Trick browser into centering the modal contents */}
        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

        {/* Modal Main Body */}
        <div className="inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full border border-red-50">
          
          {/* Header Close absolute */}
          <div className="absolute top-4 right-4 z-10">
            <button
              id="close-modal-btn"
              onClick={onClose}
              className="p-1.5 rounded-full bg-white hover:bg-red-50 text-gray-500 hover:text-red-600 transition-colors border border-neutral-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Modal Left Image view */}
            <div className="relative h-64 md:h-full bg-red-50 min-h-[300px]">
              <img
                src={product.image}
                alt={product.name}
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent md:hidden" />
              <div className="absolute bottom-4 left-4 md:hidden text-white">
                <span className="bg-red-600 font-space-grotesk text-xxs font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                  {product.category}
                </span>
                <h3 className="text-xl font-bold mt-1 font-space-grotesk">{product.name}</h3>
              </div>
            </div>

            {/* Modal Right Configuration content */}
            <div className="p-6 md:p-8 flex flex-col justify-between h-full">
              <div>
                <span className="hidden md:inline-block bg-red-100 border border-red-200 text-red-700 text-xxs font-extrabold uppercase px-2.5 py-1 rounded mb-3">
                  {product.category} COLLECTION
                </span>

                <h2 className="hidden md:block font-space-grotesk text-2xl font-black text-black leading-tight mb-1">
                  {product.name}
                </h2>
                
                <p className="text-red-600 font-semibold text-xs italic tracking-wide mb-4">
                  {product.tagline}
                </p>

                {/* Stars and rating block */}
                <div className="flex items-center space-x-1.5 mb-4 bg-red-50/50 p-2 rounded-lg border border-red-100">
                  <div className="flex text-red-600">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className={`w-3.5 h-3.5 ${
                          idx < Math.floor(product.rating) ? "fill-red-600" : ""
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-gray-700 font-bold">
                    {product.rating} / 5.0
                  </span>
                  <span className="text-3xs text-gray-400 font-semibold">
                    ({product.reviewCount} reviews)
                  </span>
                </div>

                <p className="text-gray-600 text-xs leading-relaxed mb-5">
                  {product.description}
                </p>

                {/* Sizing selection radio pills */}
                <div className="mb-5">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block mb-2.5">
                    Select Jar Size & Weight
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(["Classic 350g", "Family 600g", "Chef Selection 1kg"] as const).map((size) => (
                      <button
                        id={`size-btn-${size.replace(/\s+/g, "-")}`}
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`py-2 px-1 text-center rounded-lg border text-3xs font-bold transition-all cursor-pointer ${
                          selectedSize === size
                            ? "border-red-600 bg-red-600 text-white shadow-xs"
                            : "border-red-100 bg-white text-gray-600 hover:border-red-400"
                        }`}
                      >
                        <div className="uppercase tracking-tight">{size.split(" ")[0]}</div>
                        <div className={`text-3xs font-normal ${selectedSize === size ? "text-white/80" : "text-gray-400"}`}>
                          {size.split(" ")[1]}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Ingredients tag list */}
                <div className="mb-6">
                  <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                    Ingredients List
                  </h4>
                  <p className="text-gray-500 text-3xs font-medium bg-neutral-50 px-3 py-2 rounded-lg border border-neutral-100 leading-normal">
                    {product.ingredients.join(", ")}
                  </p>
                </div>
              </div>

              {/* Recalculated total and add block */}
              <div className="border-t border-red-100 pt-5 mt-auto flex items-center justify-between">
                <div>
                  <span className="text-3xs text-gray-400 uppercase font-medium block">Total Price</span>
                  <span className="text-red-700 font-space-grotesk text-2xl font-black">
                    ${calculatedPrice.toFixed(2)}
                  </span>
                </div>

                <div className="flex gap-2">
                  <button
                    id="modal-add-to-cart-btn"
                    onClick={() => {
                      onAddToCartWithSize(product, selectedSize, calculatedPrice);
                      onClose();
                    }}
                    className="bg-red-600 hover:bg-neutral-900 border border-red-600 text-white font-space-grotesk text-xs tracking-widest font-extrabold uppercase px-6 py-3 rounded-lg transition-colors cursor-pointer"
                  >
                    Add To Basket
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
