/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from "react";
import { Search, Flame, SlidersHorizontal, Grid, Archive, Sparkles, X } from "lucide-react";
import { Product } from "../types";
import { PRODUCTS } from "../data/products";
import ProductCard from "./ProductCard";

interface ProductListProps {
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
  selectedCategory: "All" | "Classic" | "Spicy" | "Sweet" | "Specialty";
  setSelectedCategory: (cat: "All" | "Classic" | "Spicy" | "Sweet" | "Specialty") => void;
}

export default function ProductList({
  onAddToCart,
  onQuickView,
  selectedCategory,
  setSelectedCategory
}: ProductListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"default" | "price-lowest" | "price-highest" | "reviews">("default");
  const [spicinessFilter, setSpicinessFilter] = useState<number | null>(null);

  // Filters categories & keys & spiciness level
  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];

    // 1. Category search filter
    if (selectedCategory !== "All") {
      result = result.filter(p => p.category === selectedCategory);
    }

    // 2. Text input details matching (Titles and ingredients)
    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        p => 
          p.name.toLowerCase().includes(q) || 
          p.description.toLowerCase().includes(q) ||
          p.ingredients.some(ing => ing.toLowerCase().includes(q))
      );
    }

    // 3. Spiciness filter limit
    if (spicinessFilter !== null) {
      result = result.filter(p => p.spiciness === spicinessFilter);
    }

    // 4. Sorting logic
    if (sortBy === "price-lowest") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-highest") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "reviews") {
      result.sort((a, b) => b.reviewCount - a.reviewCount);
    }

    return result;
  }, [selectedCategory, searchQuery, sortBy, spicinessFilter]);

  const categories: ("All" | "Classic" | "Spicy" | "Sweet" | "Specialty")[] = [
    "All",
    "Classic",
    "Spicy",
    "Sweet",
    "Specialty"
  ];

  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSortBy("default");
    setSpicinessFilter(null);
  };

  return (
    <div className="space-y-8 py-4 md:py-8">
      {/* Search Header Banner */}
      <section className="text-center max-w-2xl mx-auto px-4">
        <span className="text-red-655 font-bold text-xs tracking-widest block uppercase">
          DOPPO CURATIVE INVENTORY
        </span>
        <h1 className="text-3xl md:text-4.5xl font-black text-slate-950 tracking-tighter uppercase mt-4">
          Premium Artisanal Pickle Shelf
        </h1>
        <p className="text-slate-500 text-xs mt-2 leading-relaxed font-medium">
          Filter and explore our dynamic harvest. Whether you desire classic garden dills, warm bird-eye chili brines, or sweet beetroot spears, Doppo has you covered.
        </p>
      </section>

      {/* Grid of Tools, Filters and Sorters */}
      <section className="bg-white border border-red-100/60 rounded-3xl p-6 space-y-4">
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
          
          {/* Left: Category tabs */}
          <div className="flex flex-wrap gap-1.5 w-full lg:w-auto">
            {categories.map((cat) => (
              <button
                id={`cat-btn-${cat}`}
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4.5 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-wider border cursor-pointer transition-all ${
                  selectedCategory === cat
                    ? "bg-red-600 border-red-650 text-white"
                    : "bg-white border-red-100 text-slate-600 hover:border-red-400"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Right: Search Input Bar */}
          <div className="relative w-full lg:max-w-xs">
            <Search className="absolute left-4.5 top-3 h-4 w-4 text-slate-400" />
            <input
              id="product-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search names..."
              className="w-full px-11 py-2.5 text-xs bg-slate-50 border border-red-50 rounded-full focus:bg-white focus:border-red-600 outline-none transition-colors uppercase tracking-wide"
            />
            {searchQuery && (
              <button
                id="search-clear-btn"
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-3 text-slate-400 hover:text-red-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Extended Sorter / Filter Options Ribbon */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between border-t border-red-50 pt-4 text-xs">
          {/* Spiciness fast selection buttons */}
          <div className="flex items-center space-x-2.5 w-full sm:w-auto">
            <SlidersHorizontal className="w-4 h-4 text-red-600 shrink-0" />
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Spiciness:</span>
            
            <div className="flex items-center space-x-1.5">
              {([0, 1, 2, 3] as const).map((lvl) => (
                <button
                  id={`spice-filter-${lvl}`}
                  key={lvl}
                  onClick={() => setSpicinessFilter(spicinessFilter === lvl ? null : lvl)}
                  className={`px-3 py-1.5 rounded-full border text-[9px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    spicinessFilter === lvl
                      ? "bg-red-55 border-red-600 text-red-650 font-black"
                      : "bg-white border-red-100 text-slate-550 hover:border-red-350"
                  }`}
                >
                  {lvl === 0 ? "Mild" : "🔥".repeat(lvl)}
                </button>
              ))}
            </div>
          </div>

          {/* Sorting Dropdown */}
          <div className="flex items-center space-x-2.5 w-full sm:w-auto justify-end">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest animate-none">Sort Products:</span>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e: any) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-red-100 bg-slate-50 rounded-full text-[10px] font-bold text-slate-600 focus:outline-none focus:border-red-655 cursor-pointer uppercase tracking-wider"
            >
              <option value="default">Release Default</option>
              <option value="price-lowest">Price: Low to High</option>
              <option value="price-highest">Price: High to Low</option>
              <option value="reviews">Popular: Most Reviews</option>
            </select>
          </div>
        </div>
      </section>

      {/* Grid of Results */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-20 bg-white border border-red-100/60 rounded-3xl space-y-4">
          <Archive className="w-12 h-12 text-red-600 mx-auto" />
          <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">No Pickles Found</h3>
          <p className="text-slate-500 text-xs max-w-sm mx-auto font-medium">
            No gourmet entries matched your given filters or searching keywords (&quot;{searchQuery}&quot;). Try resetting your configuration.
          </p>
          <button
            id="empty-shelf-reset"
            onClick={handleClearFilters}
            className="bg-red-600 text-white font-bold py-3 px-6 rounded-full uppercase tracking-widest text-[10px] hover:bg-red-700 transition-colors cursor-pointer"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onAddToCart={onAddToCart}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      )}

      {/* Specialty Bottom Promo Callout */}
      <section className="bg-red-50/20 rounded-3xl p-6 border border-red-100/60 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="text-red-700 font-bold text-xs uppercase tracking-widest flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 fill-red-700 text-red-700" />
            FREE RECIPES IN ALL SHIPMENTS
          </span>
          <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">All our bulk or direct orders arrive bundled with Julian&apos;s 2026 Pickle Fermentation Booklet.</p>
        </div>
        
        <button
          id="promo-explore-all"
          onClick={handleClearFilters}
          className="text-red-600 hover:text-neutral-900 text-[10px] tracking-widest font-black uppercase py-2 cursor-pointer border-b-2 border-red-500 hover:border-black transition-colors"
        >
          Reset Filters & See All
        </button>
      </section>
    </div>
  );
}
