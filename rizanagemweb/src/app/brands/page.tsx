"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, ChevronRight, Sparkles } from "lucide-react";
import { ALL_BRANDS, FEATURED_BRANDS } from "@/lib/catalogData";

const CATEGORIES = ["All", "Popular", "Metals", "Gemstones", "Tools & Equipment"] as const;

export default function BrandsPage() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredBrands = useMemo(() => {
    return ALL_BRANDS.filter((brand) => {
      const matchesCategory =
        selectedCategory === "All" ||
        (selectedCategory === "Popular"
          ? brand.category === "Popular" || brand.featured
          : brand.category === selectedCategory);
      const matchesSearch = brand.name.toLowerCase().includes(searchQuery.toLowerCase().trim());
      return matchesCategory && matchesSearch;
    }).sort((a, b) => a.name.localeCompare(b.name));
  }, [selectedCategory, searchQuery]);

  return (
    <main className="min-h-screen bg-brand-black pt-28 pb-24 text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-2.5 mb-3">
            <span className="w-8 h-[1px] bg-brand-gold" />
            <span className="text-brand-gold text-[11px] font-semibold uppercase tracking-[0.25em]">
              Trusted Industry Leaders
            </span>
            <span className="w-8 h-[1px] bg-brand-gold" />
          </div>
          <h1 className="font-serif text-4xl md:text-5xl text-white mb-4">
            Shop by <span className="italic text-brand-gold font-light">Brand</span>
          </h1>
          <p className="font-sans text-brand-silver/80 max-w-2xl text-sm md:text-base leading-relaxed">
            Explore world-renowned jewelry tools, equipment, precious metals, and gemstone brands trusted by master jewelers worldwide.
          </p>
        </div>

        {/* Featured Brands Strip */}
        <section className="mb-14">
          <div className="flex items-center gap-2 mb-6">
            <Sparkles size={15} className="text-brand-gold" />
            <h2 className="font-serif text-2xl text-white">Featured Brands</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {FEATURED_BRANDS.slice(0, 12).map((brand) => (
              <Link
                key={brand.slug}
                href={`/brands/${brand.slug}`}
                className="group flex items-center justify-between px-4 py-4 rounded-lg bg-brand-dark border border-neutral-800 hover:border-brand-gold/60 hover:bg-neutral-900 transition-all"
              >
                <span className="font-serif text-sm text-white group-hover:text-brand-gold transition-colors truncate pr-2">
                  {brand.name}
                </span>
                <ChevronRight size={14} className="text-neutral-600 group-hover:text-brand-gold group-hover:translate-x-0.5 transition-all shrink-0" />
              </Link>
            ))}
          </div>
        </section>

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 pb-8 mb-8 border-b border-neutral-900">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs uppercase tracking-widest font-semibold transition-all ${
                    active
                      ? "bg-brand-gold text-brand-black"
                      : "bg-brand-dark text-brand-silver border border-neutral-800 hover:border-brand-gold/50 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search brands..."
              className="w-full bg-brand-dark border border-neutral-800 focus:border-brand-gold rounded-full pl-10 pr-4 py-2 text-xs text-white placeholder:text-neutral-500 focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* All Brands Directory */}
        {filteredBrands.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
            {filteredBrands.map((brand) => (
              <Link
                key={brand.slug}
                href={`/brands/${brand.slug}`}
                className="group flex items-center justify-between px-5 py-4 rounded-lg bg-brand-dark/50 border border-neutral-900 hover:border-brand-gold/50 hover:bg-brand-dark transition-all"
              >
                <div className="min-w-0 pr-3">
                  <p className="font-sans text-sm text-white group-hover:text-brand-gold transition-colors truncate">
                    {brand.name}
                  </p>
                  <p className="font-sans text-[10px] uppercase tracking-widest text-neutral-500 mt-0.5">
                    {brand.category}
                  </p>
                </div>
                <ChevronRight size={15} className="text-neutral-600 group-hover:text-brand-gold group-hover:translate-x-1 transition-all shrink-0" />
              </Link>
            ))}
          </div>
        ) : (
          <div className="py-16 text-center border border-dashed border-neutral-800 rounded-lg bg-brand-dark/30">
            <p className="text-brand-silver text-base mb-1">No brands matched &ldquo;{searchQuery}&rdquo;.</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="mt-3 text-xs uppercase tracking-widest text-brand-gold hover:text-white transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
