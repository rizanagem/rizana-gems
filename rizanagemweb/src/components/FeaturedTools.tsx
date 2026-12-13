"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { CURATED_PRODUCTS } from "@/lib/seedProducts";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";

export default function FeaturedTools() {
  const [tools, setTools] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchTools = async () => {
      let fetchedTools: any[] = [];
      try {
        const q = query(
          collection(db, "products"),
          where("mainCategory", "==", "Tools & Equipment")
        );
        const snapshot = await getDocs(q);
        fetchedTools = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      } catch (error) {
        console.warn("Using built-in featured tools catalog:", error);
      }

      const curatedTools = CURATED_PRODUCTS.filter(
        (p) => p.mainCategory === "Tools & Equipment"
      );

      const seenIds = new Set(fetchedTools.map((t) => t.id));
      const merged = [
        ...fetchedTools,
        ...curatedTools.filter((t) => !seenIds.has(t.id)),
      ];

      setTools(merged.slice(0, 10));
      setLoading(false);
    };

    fetchTools();
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const { current } = scrollContainerRef;
      const scrollAmount = 300;
      if (direction === "left") {
        current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      } else {
        current.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }
  };

  if (!loading && tools.length === 0) return null;

  return (
    <section className="w-full bg-brand-black py-20 border-b border-neutral-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between mb-10">
          <h2 className="font-serif text-3xl text-white">Featured Tools & Equipment</h2>
          <div className="flex gap-2">
            <button
              onClick={() => scroll("left")}
              className="w-10 h-10 rounded-full border border-neutral-800 flex items-center justify-center text-brand-silver hover:text-white hover:border-brand-gold transition-colors"
              aria-label="Scroll left"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-10 h-10 rounded-full border border-neutral-800 flex items-center justify-center text-brand-silver hover:text-white hover:border-brand-gold transition-colors"
              aria-label="Scroll right"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex gap-6 overflow-hidden">
            {[1, 2, 3, 4, 5].map((n) => (
              <div
                key={n}
                className="w-[240px] md:w-[260px] shrink-0 aspect-square bg-brand-dark/50 animate-pulse rounded-sm border border-neutral-900"
              ></div>
            ))}
          </div>
        ) : (
          <div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {tools.map((tool) => {
              const productImage =
                tool.images && tool.images.length > 0 ? tool.images[0] : "";
              const displayCode =
                tool.productCode || tool.id.substring(0, 8).toUpperCase();

              return (
                <Link
                  href={`/products/${tool.id}`}
                  key={tool.id}
                  className="w-[240px] md:w-[260px] shrink-0 group cursor-pointer flex flex-col snap-start"
                >
                  <div className="relative w-full aspect-square bg-brand-dark mb-4 overflow-hidden rounded-sm border border-neutral-900">
                    {productImage ? (
                      <Image
                        src={productImage}
                        alt={tool.title}
                        fill
                        className="object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-110"
                        unoptimized
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-brand-silver text-[10px] uppercase tracking-widest">
                          [ No Image ]
                        </span>
                      </div>
                    )}

                    {tool.brand && (
                      <span className="absolute top-3 left-3 z-20 text-[10px] uppercase tracking-widest text-brand-gold bg-brand-black/80 px-2 py-0.5 rounded-sm border border-brand-gold/30">
                        {tool.brand}
                      </span>
                    )}

                    <button
                      onClick={(e) => e.preventDefault()}
                      className="absolute top-4 right-4 z-20 text-brand-silver hover:text-brand-gold transition-colors"
                      aria-label="Save item"
                    >
                      <Heart size={18} strokeWidth={1.5} />
                    </button>
                  </div>

                  <div className="flex flex-col items-center text-center mt-auto">
                    <h3 className="font-serif text-lg text-white mb-1 group-hover:text-brand-gold transition-colors truncate w-full px-2">
                      {tool.title}
                    </h3>
                    <p className="font-sans text-brand-silver text-sm">
                      ${tool.price?.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </p>
                    <p className="font-sans text-brand-silver/50 text-[10px] uppercase tracking-widest mt-1.5">
                      Code: {displayCode}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
