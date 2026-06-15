/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, Star, ShoppingCart, Flame } from "lucide-react";
import { Product } from "../types";
import { PRODUCTS } from "../data/products";

interface ProductCarouselProps {
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export default function ProductCarousel({ onAddToCart, onQuickView }: ProductCarouselProps) {
  // Take BestSellers to display in the main slideshow
  const carouselProducts = PRODUCTS.filter(p => p.isBestSeller || p.id === "doppo-ruby-sweet");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % carouselProducts.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [carouselProducts.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? carouselProducts.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % carouselProducts.length);
  };

  const activeProduct = carouselProducts[currentIndex];

  return (
    <div className="relative bg-white border border-red-100 rounded-2xl overflow-hidden shadow-xs py-8 md:py-12 px-6 md:px-12">
      {/* Red corner aesthetic accents */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-bl-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-red-50/50 rounded-tr-full pointer-events-none" />

      {/* Decorative Branding */}
      <div className="mb-4">
        <span className="text-red-600 font-space-grotesk text-xs tracking-widest font-extrabold uppercase border-b-2 border-red-600 pb-1">
          DOPPO SPOTLIGHT
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Side: Product Description Details & Add-to-Cart */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-4 md:space-y-6 z-10">
          <div className="flex items-center space-x-2">
            <div className="flex text-red-600">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(activeProduct.rating) ? "fill-red-600" : ""
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-gray-500 font-bold">
              {activeProduct.rating} / 5.0 out of {activeProduct.reviewCount} customer reviews
            </span>
          </div>

          <div className="space-y-2">
            <h2 className="font-space-grotesk text-3xl md:text-5xl font-black text-black leading-tight">
              {activeProduct.name}
            </h2>
            <p className="font-plus-jakarta text-red-600 font-semibold text-lg italic tracking-wide">
              &quot;{activeProduct.tagline}&quot;
            </p>
          </div>

          <p className="text-gray-600 text-sm md:text-base leading-relaxed max-w-xl">
            {activeProduct.description}
          </p>

          {/* Quick-spec bubbles */}
          <div className="flex flex-wrap gap-2 pt-2">
            {activeProduct.features.slice(0, 3).map((feat, i) => (
              <span
                key={i}
                className="text-xxs bg-red-50 text-red-600 font-semibold border border-red-100 rounded-full px-3 py-1 uppercase"
              >
                ✓ {feat}
              </span>
            ))}
            {activeProduct.spiciness > 0 && (
              <span className="text-xxs bg-red-600 text-white font-bold rounded-full px-3 py-1 flex items-center gap-1">
                <Flame className="w-3 h-3 fill-white" />
                {activeProduct.spiciness === 3 ? "ULTRA SPICY" : "SPICY"}
              </span>
            )}
          </div>

          <div className="flex items-center space-x-6 pt-4 border-t border-red-50">
            <div>
              <span className="text-xs text-gray-400 block uppercase font-medium">Spotlight price</span>
              <span className="text-red-700 font-space-grotesk text-3xl font-extrabold flex items-baseline">
                ${activeProduct.price.toFixed(2)}
                <span className="text-xs text-gray-400 font-normal ml-1">/ 350g jar</span>
              </span>
            </div>

            <div className="flex space-x-3">
              <button
                id="carousel-add-btn"
                onClick={() => onAddToCart(activeProduct)}
                className="flex items-center gap-2 bg-red-600 hover:bg-black text-white font-space-grotesk text-sm font-bold tracking-widest uppercase px-6 py-3.5 rounded-xl transition-all shadow-md transform hover:-translate-y-0.5 cursor-pointer"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Buy Now</span>
              </button>
              
              <button
                id="carousel-view-btn"
                onClick={() => onQuickView(activeProduct)}
                className="bg-white hover:bg-red-50 text-red-600 font-space-grotesk text-sm font-bold tracking-widest uppercase px-6 py-3.5 border border-red-600 rounded-xl transition-all cursor-pointer"
              >
                See Specs
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Product image with slick frame outline */}
        <div className="lg:col-span-5 flex justify-center items-center relative py-4 z-10">
          {/* Framed Background Circle */}
          <div className="absolute w-64 h-64 md:w-80 md:h-80 rounded-full bg-red-600/5 rotate-12 transition-transform duration-500 ease-in-out" />
          
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl border-4 border-white shadow-xl overflow-hidden bg-red-50 group">
            <img
              src={activeProduct.image}
              alt={activeProduct.name}
              className="w-full h-full object-cover transform duration-500 hover:scale-105"
              referrerPolicy="no-referrer"
            />
            {/* Spice warning tag strictly red in top corner */}
            {activeProduct.spiciness > 1 && (
              <div className="absolute top-3 right-3 bg-red-600 text-white font-space-grotesk text-3xs uppercase font-extrabold tracking-widest px-2.5 py-1 rounded">
                HEAVY HEAT
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Manual Control sliders and Pagers */}
      <div className="flex justify-between items-center mt-8 pt-6 border-t border-red-50">
        {/* Navigation Dot Indicators */}
        <div className="flex space-x-2">
          {carouselProducts.map((_, i) => (
            <button
              id={`carousel-indicator-${i}`}
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                currentIndex === i ? "w-8 bg-red-600" : "w-2.5 bg-red-200 hover:bg-red-300"
              }`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>

        {/* Action Arrows */}
        <div className="flex space-x-2">
          <button
            id="carousel-prev-btn"
            onClick={handlePrev}
            className="p-2.5 border border-red-100 rounded-lg hover:border-red-600 text-gray-500 hover:text-red-600 bg-white transition-colors cursor-pointer"
            aria-label="Previous Slide"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button
            id="carousel-next-btn"
            onClick={handleNext}
            className="p-2.5 border border-red-100 rounded-lg hover:border-red-600 text-gray-500 hover:text-red-600 bg-white transition-colors cursor-pointer"
            aria-label="Next Slide"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
