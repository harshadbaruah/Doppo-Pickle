/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, FormEvent } from "react";
import { Trash2, ShoppingBag, ArrowRight, ArrowLeft, Percent, Gift, HelpCircle } from "lucide-react";
import { CartItem, Product, ViewTab } from "../types";
import { SPECIAL_OFFERS } from "../data/products";

interface CartPageProps {
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, size: string, delta: number) => void;
  onRemoveItem: (productId: string, size: string) => void;
  onContinueShopping: () => void;
  onProceedToCheckout: () => void;
  appliedDiscountCode: string;
  setAppliedDiscountCode: (code: string) => void;
}

export default function CartPage({
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onContinueShopping,
  onProceedToCheckout,
  appliedDiscountCode,
  setAppliedDiscountCode
}: CartPageProps) {
  const [promoInput, setPromoInput] = useState("");
  const [promoError, setPromoError] = useState("");
  const [promoSuccess, setPromoSuccess] = useState(appliedDiscountCode !== "");

  // Size multipliers
  const sizeMultiplier = {
    "Classic 350g": 1.0,
    "Family 600g": 1.5,
    "Chef Selection 1kg": 2.2
  };

  // Subtotal recalculator
  const subtotal = cartItems.reduce((acc, item) => {
    const itemPrice = item.product.price * sizeMultiplier[item.selectedSize];
    return acc + (itemPrice * item.quantity);
  }, 0);

  // Discount code handler
  const handleApplyPromo = (e: FormEvent) => {
    e.preventDefault();
    setPromoError("");
    const formattedCode = promoInput.trim().toUpperCase();
    
    if (formattedCode === SPECIAL_OFFERS.discountCode) {
      setAppliedDiscountCode(formattedCode);
      setPromoSuccess(true);
      setPromoInput("");
    } else {
      setPromoError("Invalid code. Try using: " + SPECIAL_OFFERS.discountCode);
      setPromoSuccess(false);
    }
  };

  const handleRemovePromo = () => {
    setAppliedDiscountCode("");
    setPromoSuccess(false);
    setPromoError("");
  };

  const discountAmount = appliedDiscountCode !== "" 
    ? (subtotal * SPECIAL_OFFERS.discountValue) / 100 
    : 0;

  const isEligibleForFreeShipping = subtotal >= SPECIAL_OFFERS.thresholdFreeShipping;
  const shippingFee = subtotal === 0 ? 0 : (isEligibleForFreeShipping ? 0 : 4.99);
  const totalAmount = subtotal - discountAmount + shippingFee;

  const freeShippingProgressPercent = Math.min((subtotal / SPECIAL_OFFERS.thresholdFreeShipping) * 100, 100);
  const remainingForFreeShipping = SPECIAL_OFFERS.thresholdFreeShipping - subtotal;

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-20 px-4 space-y-6">
        <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto border border-red-100">
          <ShoppingBag className="w-10 h-10 text-red-600" />
        </div>
        <h2 className="font-space-grotesk text-2.5xl font-black text-black">Your Basket is Empty</h2>
        <p className="text-gray-500 text-sm max-w-sm mx-auto">
          Start adding items from Doppo's gourmet pickle selection to satisfy your kitchen counter.
        </p>
        <button
          id="empty-cart-return-btn"
          onClick={onContinueShopping}
          className="inline-flex items-center gap-2 bg-red-600 hover:bg-black text-white font-space-grotesk text-xs tracking-widest font-extrabold uppercase px-6 py-3.5 rounded-xl transition-colors cursor-pointer shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Browse Pickles</span>
        </button>
      </div>
    );
  }

  return (
    <div className="py-4 md:py-8">
      {/* Title Header */}
      <div className="mb-10 text-center md:text-left border-b border-red-100/60 pb-5">
        <h1 className="text-3xl font-black text-slate-950 uppercase tracking-tight">
          Shopping <span className="text-red-600">Basket</span>
        </h1>
        <p className="text-slate-400 text-xs mt-1 uppercase tracking-widest font-bold">Review your selections & checkout securely.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Basket Items */}
        <div className="lg:col-span-8 space-y-4">
          
          {/* Dynamic Free Shipping Progress alert banner */}
          <div className="bg-red-50/20 border border-red-100/60 rounded-3xl p-5 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-bold text-red-600">
              <span className="flex items-center gap-2 uppercase tracking-widest text-[9px]">
                <Gift className="w-4 h-4" />
                {isEligibleForFreeShipping ? "CORNER UNLOCKED!" : "FREE DELIVERY ACCELERATOR"}
              </span>
              <span className="text-[10px] font-black uppercase tracking-wider">
                {isEligibleForFreeShipping ? "FREE SHIPPING" : `$${remainingForFreeShipping.toFixed(2)} away`}
              </span>
            </div>
            
            <div className="w-full h-2 bg-red-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-red-600 rounded-full transition-all duration-500" 
                style={{ width: `${freeShippingProgressPercent}%` }}
              />
            </div>
            
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
              {isEligibleForFreeShipping 
                ? "Congratulations! Your cart has qualified for absolute free courier shipping."
                : `Spend just $${remainingForFreeShipping.toFixed(2)} more to avoid standard courier courier fees of $4.99.`
              }
            </p>
          </div>

          {/* List of Cart Items */}
          <div className="divide-y divide-red-50 border border-red-100/60 rounded-3xl bg-white overflow-hidden">
            {cartItems.map((item) => {
              const basePrice = item.product.price;
              const unitMultiplier = sizeMultiplier[item.selectedSize];
              const singleItemPrice = basePrice * unitMultiplier;
              const lineTotal = singleItemPrice * item.quantity;

              return (
                <div 
                  id={`cart-item-${item.product.id}-${item.selectedSize.replace(/\s+/g, "")}`}
                  key={`${item.product.id}-${item.selectedSize}`} 
                  className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  {/* Left: thumb and product metadata */}
                  <div className="flex items-center space-x-4">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-16 h-16 object-cover rounded-lg border border-red-50"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h3 className="font-space-grotesk text-sm font-bold text-black hover:text-red-600 cursor-pointer">
                        {item.product.name}
                      </h3>
                      <span className="inline-block px-2 py-0.5 rounded-full bg-red-50 text-red-600 text-[10px] font-bold border border-red-100 mt-1 uppercase">
                        {item.selectedSize}
                      </span>
                      <span className="block text-3xs text-gray-400 font-medium mt-1">
                        Unit Price: ${singleItemPrice.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* Right Actions: Counts and Prices */}
                  <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-0 pt-4 sm:pt-0 border-red-50">
                    <div className="flex items-center space-x-1.5">
                      <button
                        id={`quantity-minus-${item.product.id}-${item.selectedSize.replace(/\s+/g, "")}`}
                        onClick={() => onUpdateQuantity(item.product.id, item.selectedSize, -1)}
                        disabled={item.quantity <= 1}
                        className="w-8 h-8 rounded-lg bg-neutral-50 hover:bg-red-50 hover:text-red-600 border border-neutral-100 text-gray-500 font-bold transition-all disabled:opacity-30 disabled:hover:bg-neutral-50 cursor-pointer"
                      >
                        -
                      </button>
                      <span className="w-8 font-space-grotesk text-sm font-bold text-center">
                        {item.quantity}
                      </span>
                      <button
                        id={`quantity-plus-${item.product.id}-${item.selectedSize.replace(/\s+/g, "")}`}
                        onClick={() => onUpdateQuantity(item.product.id, item.selectedSize, 1)}
                        className="w-8 h-8 rounded-lg bg-neutral-50 hover:bg-red-50 hover:text-red-600 border border-neutral-100 text-gray-500 font-bold transition-all cursor-pointer"
                      >
                        +
                      </button>
                    </div>

                    <div className="text-right flex items-center space-x-4">
                      <span className="font-space-grotesk text-sm font-black text-red-600 block min-w-[70px]">
                        ${lineTotal.toFixed(2)}
                      </span>
                      <button
                        id={`remove-${item.product.id}-${item.selectedSize.replace(/\s+/g, "")}`}
                        onClick={() => onRemoveItem(item.product.id, item.selectedSize)}
                        className="p-1.5 text-neutral-400 hover:text-red-600 hover:bg-red-50 bg-neutral-50 rounded-lg transition-colors cursor-pointer"
                        title="Delete product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Secondary Actions Row */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between pt-2">
            <button
              id="cart-continue-btn"
              onClick={onContinueShopping}
              className="w-full sm:w-auto text-red-600 hover:text-black font-space-grotesk text-xs tracking-widest font-bold uppercase py-3 border-b-2 border-transparent hover:border-red-600 transition-all cursor-pointer"
            >
              ← Back To Pickles
            </button>
          </div>
        </div>

        {/* Right Side: Price summary Pane */}
        <aside className="lg:col-span-4 bg-red-600 text-white rounded-3xl p-8 space-y-6 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-full pointer-events-none" />
          
          <h2 className="font-bold text-xs uppercase tracking-[0.2em] text-white/50 pb-3 border-b border-white/10">
            Sum Totals
          </h2>

          {/* Calculations Blocks */}
          <div className="space-y-4 text-xs font-bold uppercase tracking-wider">
            <div className="flex justify-between text-white/60">
              <span>Subtotal Items</span>
              <span className="text-white">${subtotal.toFixed(2)}</span>
            </div>

            {promoSuccess && (
              <div className="flex justify-between text-white font-medium">
                <span className="flex items-center gap-1.5 text-white/80">
                  Promo Saved ({SPECIAL_OFFERS.discountCode})
                  <button id="remove-promo-btn" onClick={handleRemovePromo} className="text-[9px] text-white/50 hover:text-white underline uppercase tracking-widest font-bold cursor-pointer">Remove</button>
                </span>
                <span>-${discountAmount.toFixed(2)}</span>
              </div>
            )}

            <div className="flex justify-between text-white/60">
              <span>Courier Delivery</span>
              <span className="text-white">
                {shippingFee === 0 ? "FREE" : `$${shippingFee.toFixed(2)}`}
              </span>
            </div>

            <div className="border-t border-white/10 pt-4 flex justify-between text-sm font-black text-white">
              <span>ORDER TOTAL</span>
              <span className="text-white text-xl">${totalAmount.toFixed(2)}</span>
            </div>
          </div>

          {/* Promo Code Input block */}
          {!promoSuccess ? (
            <form onSubmit={handleApplyPromo} className="border-t border-white/10 pt-5 mt-4">
              <label className="text-[9px] font-black uppercase tracking-widest text-white/50 block mb-2.5">
                Apply coupon code
              </label>
              <div className="flex gap-2">
                <input
                  id="promo-input"
                  type="text"
                  required
                  value={promoInput}
                  onChange={(e) => {
                    setPromoInput(e.target.value);
                    setPromoError("");
                  }}
                  placeholder="CODE..."
                  className="flex-1 bg-white/10 text-white placeholder-white/30 px-4 py-2.5 text-xs border border-white/10 rounded-full focus:bg-white/20 outline-none uppercase font-bold tracking-wider"
                />
                <button
                  id="promo-apply-btn"
                  type="submit"
                  className="bg-white hover:bg-slate-50 px-5 py-2.5 rounded-full text-red-600 text-[10px] font-black uppercase tracking-widest cursor-pointer transition-colors"
                >
                  Apply
                </button>
              </div>
              {promoError && (
                <p className="text-white text-[9px] mt-2 font-bold uppercase tracking-wider">{promoError}</p>
              )}
              <p className="text-[9px] text-white/40 mt-3 font-bold uppercase tracking-wider leading-relaxed">
                Hint: Use code <strong className="text-white underline">DOPPORED</strong> for 15% off.
              </p>
            </form>
          ) : (
            <div className="bg-white/10 border border-white/20 text-white px-4 py-3 rounded-2xl text-[10px] uppercase font-bold tracking-widest flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Percent className="w-4 h-4 text-white" />
                Promo applied! 15% off
              </span>
            </div>
          )}

          {/* Direct primary checkout btn */}
          <button
            id="proceed-checkout-btn"
            onClick={onProceedToCheckout}
            className="w-full bg-white hover:bg-slate-100 text-red-600 text-xs tracking-widest font-black uppercase py-4 rounded-2xl transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg mt-4"
          >
            <span>Proceed to Checkout</span>
            <ArrowRight className="w-4 h-4 text-red-600" />
          </button>

          {/* Secure Trust details */}
          <div className="text-center text-[9px] text-white/40 font-black uppercase tracking-widest mt-4 leading-normal">
            SSL encrypted • Doppo hand-packed dispatch
          </div>
        </aside>
      </div>
    </div>
  );
}
