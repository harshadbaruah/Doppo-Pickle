/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShoppingBag, Menu, X, Landmark, Heart } from "lucide-react";
import { useState } from "react";
import { ViewTab } from "../types";

interface NavbarProps {
  activeTab: ViewTab;
  setActiveTab: (tab: ViewTab) => void;
  cartCount: number;
}

export default function Navbar({ activeTab, setActiveTab, cartCount }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navigationItems: { id: ViewTab; label: string }[] = [
    { id: "home", label: "Home" },
    { id: "products", label: "Our Pickles" },
    { id: "about", label: "About Doppo" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-red-100">
      <div className="max-w-7xl mx-auto px-10">
        <div className="flex justify-between h-20 items-center">
          {/* Logo Brand Title */}
          <button 
            id="nav-logo"
            onClick={() => { setActiveTab("home"); setIsOpen(false); }}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-white transition-transform duration-350 group-hover:scale-105">
              <span className="text-white font-black text-xl italic">D</span>
            </div>
            <span className="text-2xl font-black tracking-tighter text-red-600 uppercase transition-colors duration-300 group-hover:text-red-700">
              Doppo
            </span>
            <span className="hidden sm:inline-block bg-red-50 text-red-600 text-3xs px-2 py-0.5 rounded-full border border-red-100 uppercase tracking-widest font-black">
              CURED
            </span>
          </button>

          {/* Desktop Navigation Link Tabs */}
          <div className="hidden md:flex space-x-8 items-center h-full">
            {navigationItems.map((item) => {
              const isActive = activeTab === item.id || (item.id === "products" && activeTab === "checkout");
              return (
                <button
                  id={`nav-item-${item.id}`}
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`h-full relative flex items-center px-1 font-bold text-xs uppercase tracking-widest cursor-pointer transition-colors ${
                    isActive 
                      ? "text-red-600 border-b-2 border-red-600" 
                      : "text-slate-500 hover:text-red-600"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Cart and Extra Action Items */}
          <div className="hidden md:flex items-center space-x-6">
            <button
              id="wishlist-btn"
              className="p-2 text-slate-400 hover:text-red-600 rounded-full hover:bg-red-50 transition-colors"
              title="Favorites"
            >
              <Heart className="w-5 h-5" />
            </button>
            <button
              id="cart-tab-btn"
              onClick={() => setActiveTab("cart")}
              className={`relative flex items-center gap-2.5 transition-all duration-300 cursor-pointer ${
                activeTab === "cart" 
                  ? "text-red-600 font-bold"
                  : "text-slate-600 hover:text-red-600"
              }`}
            >
              <div className="relative">
                <ShoppingBag className="w-5 h-5 text-slate-600 group-hover:text-red-600" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="text-xs font-bold uppercase tracking-widest">Cart</span>
            </button>
          </div>

          {/* Mobile hamburger menu trigger */}
          <div className="flex items-center md:hidden space-x-2">
            <button
              id="mobile-cart-btn"
              onClick={() => setActiveTab("cart")}
              className="relative p-2.5 text-red-600 border border-red-100 rounded-full bg-red-50"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-white text-xxs font-bold">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              id="mobile-nav-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-600 hover:text-red-600 focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation overlay */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-red-50 py-4 px-4 shadow-lg animate-fadeIn">
          <div className="flex flex-col space-y-3">
            {navigationItems.map((item) => (
              <button
                id={`mobile-nav-${item.id}`}
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsOpen(false);
                }}
                className={`py-3 px-4 rounded-lg text-left font-medium text-sm tracking-wide transition-all uppercase ${
                  activeTab === item.id
                    ? "bg-red-50 text-red-600 font-bold border-l-4 border-red-600"
                    : "text-gray-600 hover:bg-neutral-50 hover:text-red-500"
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              id="mobile-basket-btn"
              onClick={() => {
                setActiveTab("cart");
                setIsOpen(false);
              }}
              className={`flex items-center justify-between py-3 px-4 rounded-lg font-medium text-sm uppercase ${
                activeTab === "cart"
                  ? "bg-red-600 text-white font-bold"
                  : "bg-red-50 text-red-600 border border-red-100"
              }`}
            >
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-4 h-4" />
                <span>My Basket</span>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                activeTab === "cart" ? "bg-white text-red-600" : "bg-red-600 text-white"
              }`}>
                {cartCount} items
              </span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
