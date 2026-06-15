/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { ViewTab, Product, CartItem } from "./types";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import ProductList from "./components/ProductList";
import AboutUs from "./components/AboutUs";
import ContactUs from "./components/ContactUs";
import CartPage from "./components/CartPage";
import CheckoutPage from "./components/CheckoutPage";
import ProductDetailsModal from "./components/ProductDetailsModal";
import Footer from "./components/Footer";

export default function App() {
  const [activeTab, setActiveTab] = useState<ViewTab>("home");
  const [selectedCategory, setSelectedCategory] = useState<"All" | "Classic" | "Spicy" | "Sweet" | "Specialty">("All");
  
  // Local persistence storage for Cart items
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem("doppo_cart_items");
    return saved ? JSON.parse(saved) : [];
  });

  const [appliedDiscountCode, setAppliedDiscountCode] = useState<string>(() => {
    return localStorage.getItem("doppo_discount_code") || "";
  });

  const [selectedQuickViewProduct, setSelectedQuickViewProduct] = useState<Product | null>(null);

  useEffect(() => {
    localStorage.setItem("doppo_cart_items", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem("doppo_discount_code", appliedDiscountCode);
  }, [appliedDiscountCode]);

  // Action: Add product automatically from card click (defaults to classic size)
  const handleAddToCart = (product: Product) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find(
        (item) => item.product.id === product.id && item.selectedSize === "Classic 350g"
      );
      if (existing) {
        return prevItems.map((item) =>
          item.product.id === product.id && item.selectedSize === "Classic 350g"
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevItems, { product, quantity: 1, selectedSize: "Classic 350g" }];
    });
  };

  // Action: Add product with selective weight configurations from configuration modal
  const handleAddToCartWithSize = (
    product: Product,
    size: "Classic 350g" | "Family 600g" | "Chef Selection 1kg",
    price: number
  ) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find(
        (item) => item.product.id === product.id && item.selectedSize === size
      );
      if (existing) {
        return prevItems.map((item) =>
          item.product.id === product.id && item.selectedSize === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevItems, { product, quantity: 1, selectedSize: size }];
    });
  };

  const handleUpdateQuantity = (productId: string, size: string, delta: number) => {
    setCartItems((prevItems) =>
      prevItems.map((item) => {
        if (item.product.id === productId && item.selectedSize === size) {
          const nextQty = item.quantity + delta;
          return { ...item, quantity: Math.max(1, nextQty) };
        }
        return item;
      })
    );
  };

  const handleRemoveItem = (productId: string, size: string) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => !(item.product.id === productId && item.selectedSize === size))
    );
  };

  const handleOrderSuccess = () => {
    setCartItems([]);
    setAppliedDiscountCode("");
    setActiveTab("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Quick switch renderer depending on activeTab value
  const renderTabContent = () => {
    switch (activeTab) {
      case "home":
        return (
          <Home
            setActiveTab={setActiveTab}
            onAddToCart={handleAddToCart}
            onQuickView={(p) => setSelectedQuickViewProduct(p)}
            setSelectedCategory={setSelectedCategory}
          />
        );
      case "products":
        return (
          <ProductList
            onAddToCart={handleAddToCart}
            onQuickView={(p) => setSelectedQuickViewProduct(p)}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />
        );
      case "about":
        return <AboutUs />;
      case "contact":
        return <ContactUs />;
      case "cart":
        return (
          <CartPage
            cartItems={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onContinueShopping={() => {
              setSelectedCategory("All");
              setActiveTab("products");
            }}
            onProceedToCheckout={() => setActiveTab("checkout")}
            appliedDiscountCode={appliedDiscountCode}
            setAppliedDiscountCode={setAppliedDiscountCode}
          />
        );
      case "checkout":
        return (
          <CheckoutPage
            cartItems={cartItems}
            appliedDiscountCode={appliedDiscountCode}
            onOrderSuccess={handleOrderSuccess}
            onBackToCart={() => setActiveTab("cart")}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div id="app-root-container" className="min-h-screen flex flex-col bg-white text-neutral-900 selection:bg-red-600 selection:text-white">
      
      {/* Premium Red Top Header Accent Banner */}
      <div id="brand-header-accent" className="bg-red-600 text-white text-center py-2 px-4 text-3xs font-extrabold uppercase tracking-widest flex items-center justify-center gap-1">
        <span>🌶️ SUMMER SPECIAL: FREE INSULATED DELIVERY ACROSS ALL ORDERS ABOVE $40.00 US</span>
      </div>

      {/* Navigation Header bar state */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }} 
        cartCount={totalCartCount} 
      />

      {/* Primary Context stage */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div id="active-content-stage" className="animate-fadeIn">
          {renderTabContent()}
        </div>
      </main>

      {/* Product Detail parameters modal drawer */}
      {selectedQuickViewProduct && (
        <ProductDetailsModal
          product={selectedQuickViewProduct}
          onClose={() => setSelectedQuickViewProduct(null)}
          onAddToCartWithSize={handleAddToCartWithSize}
        />
      )}

      {/* Sticky footer blocks */}
      <Footer setActiveTab={(tab) => {
        setActiveTab(tab);
        window.scrollTo({ top: 0 });
      }} />
    </div>
  );
}
