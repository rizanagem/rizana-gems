"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  User,
  ShoppingBag,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  Sparkles,
} from "lucide-react";
import { PRODUCT_MENU_CATEGORIES, FEATURED_BRANDS } from "@/lib/catalogData";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDesktopMenu, setActiveDesktopMenu] = useState<"products" | "brands" | null>(null);
  const [activeProductCatId, setActiveProductCatId] = useState<string>(
    PRODUCT_MENU_CATEGORIES[0].id
  );

  // Mobile accordion states
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [mobileBrandsOpen, setMobileBrandsOpen] = useState(false);
  const [mobileExpandedCatId, setMobileExpandedCatId] = useState<string | null>(null);

  const activeCategory =
    PRODUCT_MENU_CATEGORIES.find((cat) => cat.id === activeProductCatId) ||
    PRODUCT_MENU_CATEGORIES[0];

  const closeAllMenus = () => {
    setActiveDesktopMenu(null);
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className="w-full relative z-50"
      onMouseLeave={() => setActiveDesktopMenu(null)}
    >
      {/* Top Announcement Bar */}
      <div className="hidden lg:flex justify-center lg:justify-between items-center px-12 py-2 bg-brand-dark text-xs tracking-wider text-brand-silver">
        <span>Worldwide Shipping</span>
        <span>Certified Gemstones</span>
        <span>Secure Payments</span>
        <span>Lifetime Care</span>
      </div>

      {/* Main Navigation */}
      <div className="flex justify-between items-center px-6 lg:px-12 py-5 bg-brand-black border-b border-brand-dark relative">
        {/* Left: Navigation Links & Mobile Menu Toggle */}
        <div className="flex-1 flex justify-start items-center">
          {/* Mobile Hamburger Icon */}
          <button
            className="lg:hidden text-brand-silver hover:text-brand-gold transition-colors"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-6 xl:space-x-8 text-sm font-medium tracking-widest uppercase items-center">
            {/* Products Mega Menu Trigger */}
            <div
              className="py-2"
              onMouseEnter={() => setActiveDesktopMenu("products")}
            >
              <Link
                href="/collections"
                onClick={closeAllMenus}
                className={`flex items-center gap-1.5 transition-colors ${
                  activeDesktopMenu === "products"
                    ? "text-brand-gold"
                    : "text-white hover:text-brand-gold"
                }`}
              >
                Products
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-300 ${
                    activeDesktopMenu === "products" ? "rotate-180" : ""
                  }`}
                />
              </Link>
            </div>

            {/* Brands Mega Menu Trigger */}
            <div
              className="py-2"
              onMouseEnter={() => setActiveDesktopMenu("brands")}
            >
              <Link
                href="/brands"
                onClick={closeAllMenus}
                className={`flex items-center gap-1.5 transition-colors ${
                  activeDesktopMenu === "brands"
                    ? "text-brand-gold"
                    : "text-white hover:text-brand-gold"
                }`}
              >
                Brands
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-300 ${
                    activeDesktopMenu === "brands" ? "rotate-180" : ""
                  }`}
                />
              </Link>
            </div>

            <Link
              href="/categories/gemstones"
              onMouseEnter={() => setActiveDesktopMenu(null)}
              className="text-white hover:text-brand-gold transition-colors py-2"
            >
              Gemstones
            </Link>
          </nav>
        </div>

        {/* Center: Image Logo */}
        <Link
          href="/"
          onClick={closeAllMenus}
          className="flex-shrink-0 flex items-center justify-center px-4"
        >
          <Image
            src="/logo.png"
            alt="Rizana Gems"
            width={160}
            height={60}
            className="object-contain h-auto w-32 md:w-40"
            priority
          />
        </Link>

        {/* Right: Navigation Links & Icons */}
        <div className="flex-1 flex justify-end items-center">
          <nav className="hidden lg:flex space-x-6 xl:space-x-8 text-sm font-medium tracking-widest uppercase items-center">
            <Link
              href="/about"
              onMouseEnter={() => setActiveDesktopMenu(null)}
              className="text-white hover:text-brand-gold transition-colors"
            >
              About Us
            </Link>
            <Link
              href="/contact"
              onMouseEnter={() => setActiveDesktopMenu(null)}
              className="text-white hover:text-brand-gold transition-colors"
            >
              Contact Us
            </Link>
          </nav>

          {/* Icons */}
          <div className="flex space-x-5 lg:space-x-6 items-center ml-0 lg:ml-6 xl:ml-8 lg:pl-6 xl:pl-8 lg:border-l border-neutral-800">
            <button
              className="hover:text-brand-gold transition-colors"
              aria-label="Search"
            >
              <Search size={20} strokeWidth={1.5} />
            </button>
            <button
              className="hidden md:block hover:text-brand-gold transition-colors"
              aria-label="Account"
            >
              <User size={20} strokeWidth={1.5} />
            </button>
            <button
              className="hover:text-brand-gold transition-colors relative"
              aria-label="Shopping Bag"
            >
              <ShoppingBag size={20} strokeWidth={1.5} />
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-gold opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-gold"></span>
              </span>
            </button>
          </div>
        </div>

        {/* DESKTOP PRODUCTS MEGA MENU */}
        {activeDesktopMenu === "products" && (
          <div
            className="hidden lg:block absolute top-full left-0 right-0 bg-brand-black/98 backdrop-blur-xl border-b border-neutral-800 shadow-[0_25px_60px_rgba(0,0,0,0.85)] z-50"
            onMouseEnter={() => setActiveDesktopMenu("products")}
            onMouseLeave={() => setActiveDesktopMenu(null)}
          >
            <div className="max-w-7xl mx-auto px-12 py-8">
              <div className="grid grid-cols-12 gap-8">
                {/* Left Sidebar: 9 Main Product Categories */}
                <div className="col-span-3 border-r border-neutral-800/80 pr-4 space-y-1">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-brand-gold font-semibold px-3 pb-2">
                    Shop by Category
                  </p>
                  {PRODUCT_MENU_CATEGORIES.map((category) => {
                    const isActive = category.id === activeCategory.id;
                    return (
                      <Link
                        key={category.id}
                        href={category.href}
                        onMouseEnter={() => setActiveProductCatId(category.id)}
                        onClick={closeAllMenus}
                        className={`flex items-center justify-between px-3 py-2.5 rounded-md text-xs uppercase tracking-widest font-medium transition-all ${
                          isActive
                            ? "bg-brand-gold/15 text-brand-gold border border-brand-gold/30"
                            : "text-brand-silver hover:text-white hover:bg-neutral-900/80 border border-transparent"
                        }`}
                      >
                        <span>{category.name}</span>
                        <ChevronRight
                          size={14}
                          className={`transition-transform ${
                            isActive ? "translate-x-0.5 text-brand-gold" : "opacity-40"
                          }`}
                        />
                      </Link>
                    );
                  })}
                </div>

                {/* Right Panel: Active Category Sub-Groups */}
                <div className="col-span-9 pl-2 flex flex-col justify-between">
                  <div>
                    <div className="flex items-end justify-between border-b border-neutral-800/80 pb-4 mb-6">
                      <div>
                        <h3 className="font-serif text-2xl text-white">
                          {activeCategory.name}
                        </h3>
                        <p className="font-sans text-xs text-brand-silver/70 mt-1">
                          {activeCategory.tagline}
                        </p>
                      </div>
                      <Link
                        href={activeCategory.href}
                        onClick={closeAllMenus}
                        className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-brand-gold hover:text-white transition-colors font-semibold"
                      >
                        Shop All {activeCategory.name} <ChevronRight size={14} />
                      </Link>
                    </div>

                    <div
                      className={`grid gap-8 max-h-[52vh] overflow-y-auto pr-2 ${
                        activeCategory.groups.length >= 4
                          ? "grid-cols-4"
                          : activeCategory.groups.length === 3
                          ? "grid-cols-3"
                          : "grid-cols-2"
                      }`}
                    >
                      {activeCategory.groups.map((group) => (
                        <div key={group.title}>
                          <h4 className="text-[11px] uppercase tracking-[0.2em] text-brand-gold/90 font-semibold mb-3.5">
                            {group.title}
                          </h4>
                          <ul className="space-y-2.5">
                            {group.items.map((item) => (
                              <li key={item.slug}>
                                <Link
                                  href={item.href}
                                  onClick={closeAllMenus}
                                  className="block text-xs text-brand-silver hover:text-white hover:translate-x-0.5 transition-all tracking-wide"
                                >
                                  {item.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* DESKTOP BRANDS MEGA MENU */}
        {activeDesktopMenu === "brands" && (
          <div
            className="hidden lg:block absolute top-full left-0 right-0 bg-brand-black/98 backdrop-blur-xl border-b border-neutral-800 shadow-[0_25px_60px_rgba(0,0,0,0.85)] z-50"
            onMouseEnter={() => setActiveDesktopMenu("brands")}
            onMouseLeave={() => setActiveDesktopMenu(null)}
          >
            <div className="max-w-7xl mx-auto px-12 py-8">
              <div className="flex items-end justify-between border-b border-neutral-800/80 pb-4 mb-6">
                <div>
                  <div className="inline-flex items-center gap-2 text-brand-gold text-[10px] uppercase tracking-[0.25em] font-semibold mb-1">
                    <Sparkles size={12} /> Trusted Worldwide
                  </div>
                  <h3 className="font-serif text-2xl text-white">Featured Brands</h3>
                </div>
                <Link
                  href="/brands"
                  onClick={closeAllMenus}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-neutral-800 hover:border-brand-gold text-xs uppercase tracking-widest text-brand-gold hover:text-white transition-all font-semibold"
                >
                  Shop All Brands <ChevronRight size={14} />
                </Link>
              </div>

              <div className="grid grid-cols-4 xl:grid-cols-6 gap-3">
                {FEATURED_BRANDS.map((brand) => (
                  <Link
                    key={brand.slug}
                    href={`/brands/${brand.slug}`}
                    onClick={closeAllMenus}
                    className="group flex items-center justify-between px-4 py-3 rounded-md bg-brand-dark/70 border border-neutral-800/80 hover:border-brand-gold/60 hover:bg-neutral-900 transition-all"
                  >
                    <span className="text-xs font-sans tracking-wide text-brand-silver group-hover:text-white truncate pr-2">
                      {brand.name}
                    </span>
                    <ChevronRight
                      size={12}
                      className="text-neutral-600 group-hover:text-brand-gold group-hover:translate-x-0.5 transition-all shrink-0"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* MOBILE MENU OVERLAY */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[100] bg-brand-black flex flex-col lg:hidden">
          <div className="flex justify-between items-center px-6 py-6 border-b border-brand-dark">
            <Link href="/" onClick={closeAllMenus}>
              <Image
                src="/logo.png"
                alt="Rizana Gems"
                width={120}
                height={45}
                className="object-contain"
              />
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-brand-silver hover:text-brand-gold transition-colors"
              aria-label="Close menu"
            >
              <X size={28} strokeWidth={1.5} />
            </button>
          </div>

          <div className="flex flex-col p-6 space-y-5 overflow-y-auto pb-24">
            {/* Mobile Products Accordion */}
            <div className="border-b border-neutral-900 pb-4">
              <button
                onClick={() => setMobileProductsOpen((prev) => !prev)}
                className="w-full flex items-center justify-between text-white uppercase tracking-widest text-sm font-medium hover:text-brand-gold transition-colors"
              >
                <span>Products</span>
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-300 ${
                    mobileProductsOpen ? "rotate-180 text-brand-gold" : ""
                  }`}
                />
              </button>

              {mobileProductsOpen && (
                <div className="mt-4 pl-3 border-l border-neutral-800 space-y-3">
                  {PRODUCT_MENU_CATEGORIES.map((category) => {
                    const isCatExpanded = mobileExpandedCatId === category.id;
                    return (
                      <div key={category.id}>
                        <div className="flex items-center justify-between">
                          <Link
                            href={category.href}
                            onClick={closeAllMenus}
                            className="text-xs uppercase tracking-widest text-brand-gold font-medium py-1"
                          >
                            {category.name}
                          </Link>
                          <button
                            onClick={() =>
                              setMobileExpandedCatId(isCatExpanded ? null : category.id)
                            }
                            className="p-1 text-brand-silver hover:text-white"
                            aria-label={`Toggle ${category.name}`}
                          >
                            <ChevronDown
                              size={14}
                              className={`transition-transform ${
                                isCatExpanded ? "rotate-180 text-brand-gold" : ""
                              }`}
                            />
                          </button>
                        </div>

                        {isCatExpanded && (
                          <div className="mt-2 pl-3 border-l border-neutral-800/80 space-y-3 pb-2">
                            {category.groups.map((group) => (
                              <div key={group.title}>
                                <p className="text-[10px] uppercase tracking-widest text-neutral-500 font-semibold mb-1.5">
                                  {group.title}
                                </p>
                                <div className="flex flex-col space-y-1.5">
                                  {group.items.map((item) => (
                                    <Link
                                      key={item.slug}
                                      href={item.href}
                                      onClick={closeAllMenus}
                                      className="text-xs text-brand-silver hover:text-brand-gold transition-colors"
                                    >
                                      {item.name}
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Mobile Brands Accordion */}
            <div className="border-b border-neutral-900 pb-4">
              <button
                onClick={() => setMobileBrandsOpen((prev) => !prev)}
                className="w-full flex items-center justify-between text-white uppercase tracking-widest text-sm font-medium hover:text-brand-gold transition-colors"
              >
                <span>Brands</span>
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-300 ${
                    mobileBrandsOpen ? "rotate-180 text-brand-gold" : ""
                  }`}
                />
              </button>

              {mobileBrandsOpen && (
                <div className="mt-4 pl-3 border-l border-neutral-800">
                  <div className="grid grid-cols-2 gap-2.5 mb-3">
                    {FEATURED_BRANDS.map((brand) => (
                      <Link
                        key={brand.slug}
                        href={`/brands/${brand.slug}`}
                        onClick={closeAllMenus}
                        className="text-xs text-brand-silver hover:text-brand-gold transition-colors"
                      >
                        {brand.name}
                      </Link>
                    ))}
                  </div>
                  <Link
                    href="/brands"
                    onClick={closeAllMenus}
                    className="inline-flex items-center gap-1 text-xs uppercase tracking-widest text-brand-gold font-semibold pt-2"
                  >
                    Shop All Brands <ChevronRight size={13} />
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/categories/gemstones"
              onClick={closeAllMenus}
              className="text-white uppercase tracking-widest text-sm hover:text-brand-gold transition-colors"
            >
              Gemstones
            </Link>
            <Link
              href="/about"
              onClick={closeAllMenus}
              className="text-white uppercase tracking-widest text-sm hover:text-brand-gold transition-colors"
            >
              About Us
            </Link>
            <Link
              href="/contact"
              onClick={closeAllMenus}
              className="text-white uppercase tracking-widest text-sm hover:text-brand-gold transition-colors"
            >
              Contact Us
            </Link>
            <Link
              href="/account"
              onClick={closeAllMenus}
              className="text-white uppercase tracking-widest text-sm hover:text-brand-gold transition-colors flex items-center gap-2 pt-2 border-t border-neutral-900"
            >
              <User size={16} /> My Account
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
