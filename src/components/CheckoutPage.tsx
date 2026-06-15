/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, FormEvent } from "react";
import { CreditCard, Truck, ArrowLeft, CheckCircle2, ShieldCheck, ShoppingBag } from "lucide-react";
import { CartItem, Product } from "../types";
import { SPECIAL_OFFERS } from "../data/products";

interface CheckoutPageProps {
  cartItems: CartItem[];
  appliedDiscountCode: string;
  onOrderSuccess: () => void;
  onBackToCart: () => void;
}

export default function CheckoutPage({
  cartItems,
  appliedDiscountCode,
  onOrderSuccess,
  onBackToCart
}: CheckoutPageProps) {
  // Shipping details state
  const [shippingForm, setShippingForm] = useState({
    fullName: "",
    address: "",
    city: "",
    zipCode: "",
    phone: "",
    email: ""
  });

  // Credit card details state for mock card animation
  const [paymentForm, setPaymentForm] = useState({
    cardName: "",
    cardNumber: "",
    cardExpiry: "",
    cardCvv: ""
  });

  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const sizeMultiplier = {
    "Classic 350g": 1.0,
    "Family 600g": 1.5,
    "Chef Selection 1kg": 2.2
  };

  const subtotal = cartItems.reduce((acc, item) => {
    const itemPrice = item.product.price * sizeMultiplier[item.selectedSize];
    return acc + (itemPrice * item.quantity);
  }, 0);

  const discountAmount = appliedDiscountCode !== "" 
    ? (subtotal * SPECIAL_OFFERS.discountValue) / 100 
    : 0;

  const isEligibleForFreeShipping = subtotal >= SPECIAL_OFFERS.thresholdFreeShipping;
  const shippingFee = subtotal === 0 ? 0 : (isEligibleForFreeShipping ? 0 : 4.99);
  const totalAmount = subtotal - discountAmount + shippingFee;

  // Formatter for Card Numbers (adds spacer every 4 digits)
  const handleCardNumberChange = (value: string) => {
    const numbersOnly = value.replace(/\D/g, "");
    const trimmed = numbersOnly.substring(0, 16);
    const matches = trimmed.match(/.{1,4}/g);
    const formatted = matches ? matches.join(" ") : trimmed;
    setPaymentForm({ ...paymentForm, cardNumber: formatted });
  };

  // Formatter for expiry date (MM/YY)
  const handleExpiryChange = (value: string) => {
    const numbersOnly = value.replace(/\D/g, "");
    let formatted = numbersOnly;
    if (numbersOnly.length >= 2) {
      formatted = numbersOnly.substring(0, 2) + "/" + numbersOnly.substring(2, 4);
    }
    setPaymentForm({ ...paymentForm, cardExpiry: formatted });
  };

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault();
    if (!shippingForm.fullName || !shippingForm.address || !shippingForm.email || !paymentForm.cardNumber) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setIsSuccessModalOpen(true);
    }, 1500);
  };

  const handleCloseSuccess = () => {
    setIsSuccessModalOpen(false);
    onOrderSuccess();
  };

  return (
    <div className="py-4 md:py-8 relative">
      {/* Title Header */}
      <div className="mb-10 text-center md:text-left border-b border-red-100/60 pb-5">
        <h1 className="text-3xl font-black text-slate-950 uppercase tracking-tight">
          Security <span className="text-red-600">Checkout</span>
        </h1>
        <p className="text-slate-400 text-xs mt-1 uppercase tracking-widest font-bold">Provide delivery credentials and complete order securely.</p>
      </div>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Column - Form Fields */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Section 1: Delivery detail inputs */}
          <div className="bg-white border border-red-100/60 rounded-3xl p-6 md:p-8 space-y-5">
            <h2 className="text-xs font-black text-slate-950 flex items-center gap-2 uppercase tracking-[0.16em]">
              <Truck className="w-5 h-5 text-red-600" />
              <span>1. Shipping Information</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="col-span-1 md:col-span-2">
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                  Full Recipient Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={shippingForm.fullName}
                  onChange={(e) => setShippingForm({ ...shippingForm, fullName: e.target.value })}
                  className="w-full px-4 py-2.5 text-xs bg-slate-50 border border-red-50 rounded-full focus:bg-white focus:border-red-655 outline-none uppercase tracking-wide"
                  placeholder="e.g. John Doe"
                />
              </div>

              <div className="col-span-1 md:col-span-2">
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                  Delivery Destination Address
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  required
                  value={shippingForm.address}
                  onChange={(e) => setShippingForm({ ...shippingForm, address: e.target.value })}
                  className="w-full px-4 py-2.5 text-xs bg-slate-50 border border-red-50 rounded-full focus:bg-white focus:border-red-655 outline-none uppercase tracking-wide"
                  placeholder="Street address, Apartment number..."
                />
              </div>

              <div>
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                  City
                </label>
                <input
                  id="checkout-city"
                  type="text"
                  required
                  value={shippingForm.city}
                  onChange={(e) => setShippingForm({ ...shippingForm, city: e.target.value })}
                  className="w-full px-4 py-2.5 text-xs bg-slate-50 border border-red-50 rounded-full focus:bg-white focus:border-red-655 outline-none uppercase tracking-wide"
                  placeholder="e.g. Santa Cruz"
                />
              </div>

              <div>
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                  Postal ZIP Code
                </label>
                <input
                  id="checkout-zip"
                  type="text"
                  required
                  value={shippingForm.zipCode}
                  onChange={(e) => setShippingForm({ ...shippingForm, zipCode: e.target.value })}
                  className="w-full px-4 py-2.5 text-xs bg-slate-50 border border-red-50 rounded-full focus:bg-white focus:border-red-655 outline-none uppercase tracking-wide"
                  placeholder="e.g. 95060"
                />
              </div>

              <div>
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                  Email
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  required
                  value={shippingForm.email}
                  onChange={(e) => setShippingForm({ ...shippingForm, email: e.target.value })}
                  className="w-full px-4 py-2.5 text-xs bg-slate-50 border border-red-50 rounded-full focus:bg-white focus:border-red-655 outline-none uppercase tracking-wide"
                  placeholder="e.g. customer@domain.com"
                />
              </div>

              <div>
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                  Phone Number
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  required
                  value={shippingForm.phone}
                  onChange={(e) => setShippingForm({ ...shippingForm, phone: e.target.value })}
                  className="w-full px-4 py-2.5 text-xs bg-slate-50 border border-red-50 rounded-full focus:bg-white focus:border-red-655 outline-none uppercase tracking-wide"
                  placeholder="e.g. +1 (831) 555-0199"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Payment and animated credit card details */}
          <div className="bg-white border border-red-100/60 rounded-3xl p-6 md:p-8 space-y-6">
            <h2 className="text-xs font-black text-slate-950 flex items-center gap-2 uppercase tracking-[0.16em]">
              <CreditCard className="w-5 h-5 text-red-600" />
              <span>2. Payment Details</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              
              {/* Animated Mock Credit Card on right of field list for high craftsmanship */}
              <div className="md:col-span-5 flex justify-center order-first md:order-last">
                <div className="w-64 h-40 bg-gradient-to-tr from-red-800 to-red-600 text-white rounded-2xl p-4 shadow-md flex flex-col justify-between relative overflow-hidden border border-red-500">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-bl-full pointer-events-none" />
                  
                  <div className="flex justify-between items-start">
                    <span className="font-space-grotesk text-3xs tracking-widest font-bold">DOPPO RETAIL</span>
                    <span className="text-[10px] uppercase italic opacity-85 font-semibold">Gold Card</span>
                  </div>

                  <div className="text-sm font-mono tracking-widest my-1 block">
                    {paymentForm.cardNumber || "•••• •••• •••• ••••"}
                  </div>

                  <div className="flex justify-between items-end">
                    <div className="max-w-[140px]">
                      <span className="text-[8px] uppercase tracking-wide text-white/50 block">Cardholder</span>
                      <span className="text-2xs font-bold font-mono tracking-wide uppercase block truncate">
                        {paymentForm.cardName || "YOUR FULL NAME"}
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="text-[8px] uppercase tracking-wide text-white/50 block">Expiry</span>
                      <span className="text-2xs font-mono font-bold">
                        {paymentForm.cardExpiry || "MM/YY"}
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="text-[8px] uppercase tracking-wide text-white/50 block">CVV</span>
                      <span className="text-2xs font-mono font-bold">
                        {paymentForm.cardCvv || "•••"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Input Payment forms on left */}
              <div className="md:col-span-7 space-y-4">
                <div>
                  <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                    Cardholder Full Name
                  </label>
                  <input
                    id="cc-name"
                    type="text"
                    required
                    value={paymentForm.cardName}
                    onChange={(e) => setPaymentForm({ ...paymentForm, cardName: e.target.value })}
                    className="w-full px-4 py-2.5 text-xs bg-slate-50 border border-red-50 rounded-full focus:bg-white focus:border-red-655 outline-none uppercase tracking-wide"
                    placeholder="CARDHOLDER NAME"
                  />
                </div>

                <div>
                  <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                    Debit or Credit Card Number
                  </label>
                  <input
                    id="cc-number"
                    type="text"
                    required
                    value={paymentForm.cardNumber}
                    onChange={(e) => handleCardNumberChange(e.target.value)}
                    className="w-full px-4 py-2.5 text-xs bg-slate-50 border border-red-50 rounded-full focus:bg-white focus:border-red-655 outline-none tracking-wide"
                    placeholder="4111 2222 3333 4444"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                      Expiration Date
                    </label>
                    <input
                      id="cc-expiry"
                      type="text"
                      required
                      value={paymentForm.cardExpiry}
                      onChange={(e) => handleExpiryChange(e.target.value)}
                      className="w-full px-4 py-2.5 text-xs bg-slate-50 border border-red-50 rounded-full focus:bg-white focus:border-red-655 outline-none tracking-wide"
                      placeholder="MM/YY"
                    />
                  </div>

                  <div>
                    <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                      CVV Code
                    </label>
                    <input
                      id="cc-cvv"
                      type="password"
                      required
                      maxLength={3}
                      value={paymentForm.cardCvv}
                      onChange={(e) => setPaymentForm({ ...paymentForm, cardCvv: e.target.value.replace(/\D/g, "") })}
                      className="w-full px-4 py-2.5 text-xs bg-slate-50 border border-red-50 rounded-full focus:bg-white focus:border-red-655 outline-none tracking-wide"
                      placeholder="•••"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Order brief summary overview & Final purchase actions */}
        <div className="lg:col-span-4 space-y-6">
          <aside className="bg-red-600 text-white rounded-3xl p-8 space-y-6 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-full pointer-events-none" />
            
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white/50 pb-3 border-b border-white/10">
              Review Basket
            </h2>

            {/* List of item mini card lines */}
            <div className="max-h-[220px] overflow-y-auto space-y-4 pr-1">
              {cartItems.map((item) => {
                const basePrice = item.product.price;
                const unitMultiplier = sizeMultiplier[item.selectedSize];
                const linePrice = basePrice * unitMultiplier * item.quantity;

                return (
                  <div key={`${item.product.id}-${item.selectedSize}`} className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-white">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-10 h-10 object-cover rounded-xl border border-white/10"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <span className="block max-w-[125px] truncate font-black">{item.product.name}</span>
                        <span className="text-[9px] text-white/50 block font-bold">{item.selectedSize} (x{item.quantity})</span>
                      </div>
                    </div>
                    <span className="text-white">
                      ${linePrice.toFixed(2)}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Price Calculations */}
            <div className="border-t border-white/10 pt-4 space-y-2.5 text-xs font-semibold uppercase tracking-wider">
              <div className="flex justify-between text-white/60">
                <span>Total Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              {appliedDiscountCode !== "" && (
                <div className="flex justify-between text-white font-medium">
                  <span>Code Applied ({appliedDiscountCode})</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between text-white/60">
                <span>Shipping fee</span>
                <span>{shippingFee === 0 ? "FREE" : `$${shippingFee.toFixed(2)}`}</span>
              </div>

              <div className="border-t border-white/10 pt-3 flex justify-between text-sm font-black text-white">
                <span>Grand Total</span>
                <span className="text-white text-lg">${totalAmount.toFixed(2)}</span>
              </div>
            </div>

            {/* Checkout Trigger actions */}
            <div className="space-y-3 pt-2">
              <button
                id="place-order-submit"
                type="submit"
                disabled={loading}
                className="w-full bg-white hover:bg-slate-100 text-red-600 font-bold text-xs tracking-widest uppercase py-4 rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <span className="animate-pulse">Authorizing Bank...</span>
                ) : (
                  <>
                    <ShieldCheck className="w-5 h-5 text-red-600" />
                    <span>Authorize & Pay ${totalAmount.toFixed(2)}</span>
                  </>
                )}
              </button>

              <button
                id="checkout-cancel-btn"
                type="button"
                onClick={onBackToCart}
                className="w-full bg-white/10 hover:bg-white/20 text-white font-bold text-[10px] tracking-widest uppercase py-3 border border-white/10 rounded-xl transition-all cursor-pointer"
              >
                Go Back to Basket
              </button>
            </div>
          </aside>

          <div className="p-4 bg-red-50/20 rounded-3xl border border-red-100/60 flex items-start gap-2.5 text-[9px] text-slate-500 font-bold uppercase tracking-wider leading-relaxed">
            <span className="bg-red-600 text-white px-1.5 py-0.5 rounded-full text-[8px] font-black uppercase">SSL</span>
            Any sensitive payment records are processed down a protected sandbox tunnel, maintaining full server transparency and absolute customer confidence.
          </div>
        </div>
      </form>

      {/* Success Dialog overlayheet */}
      {isSuccessModalOpen && (
        <div className="fixed inset-0 z-[100] overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 bg-neutral-900/40 backdrop-blur-xs transition-opacity" />

            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

            <div className="inline-block align-middle bg-white rounded-2xl text-center overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-md sm:w-full border-4 border-red-600 p-8">
              <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-red-100">
                <CheckCircle2 className="w-10 h-10 text-red-600" />
              </div>

              <span className="bg-red-50 text-red-600 border border-red-100 text-[9px] font-bold uppercase py-0.5 px-3 rounded-full">
                TRANSACTION CONFIRMED
              </span>

              <h2 className="font-space-grotesk text-2.5xl font-black text-black tracking-tight mt-3">
                Order Placed (DOP-{Math.floor(1000 + Math.random() * 9000)})
              </h2>

              <p className="text-gray-500 text-xs leading-normal mt-3 max-w-sm mx-auto">
                Julian Doppo and the Santa Cruz handcrafting kitchen have received your order details for <strong className="text-black">
                  {shippingForm.fullName || "your delivery name"}
                </strong>. Your crispy gourmet pickles are being prepared for dispatch! Check your inbox for confirmation.
              </p>

              {appliedDiscountCode !== "" && (
                <div className="bg-red-50 border border-red-100 text-red-600 py-1.5 px-3 rounded-lg text-xxs font-bold uppercase tracking-wide inline-block mt-4">
                  Saved 15% via {appliedDiscountCode} Code
                </div>
              )}

              <div className="border-t border-red-55 pt-6 mt-6">
                <button
                  id="success-dismiss-btn"
                  onClick={handleCloseSuccess}
                  className="w-full bg-red-600 hover:bg-neutral-950 text-white font-space-grotesk text-xs tracking-widest font-extrabold uppercase py-3 rounded-lg transition-colors cursor-pointer"
                >
                  Return to Home
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
