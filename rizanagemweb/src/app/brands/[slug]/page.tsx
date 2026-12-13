import Link from "next/link";
import AnimatedProductGrid from "@/components/AnimatedProductGrid";
import { ALL_BRANDS } from "@/lib/catalogData";
import { getProductsByBrandSlug } from "@/lib/productService";
import { ChevronLeft } from "lucide-react";

export const dynamic = "force-dynamic";
export const revalidate = 0;

interface BrandPageProps {
  params: Promise<{ slug: string }>;
}

export default async function BrandDetailPage({ params }: BrandPageProps) {
  const { slug } = await params;
  const matchedBrand = ALL_BRANDS.find((b) => b.slug === slug);

  const brandName =
    matchedBrand?.name ||
    slug
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

  const products = await getProductsByBrandSlug(slug);

  return (
    <main className="min-h-screen bg-brand-black pt-28 pb-24 text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <Link
          href="/brands"
          className="inline-flex items-center gap-2 text-brand-silver hover:text-brand-gold text-xs uppercase tracking-widest mb-8 transition-colors"
        >
          <ChevronLeft size={14} /> All Brands
        </Link>

        <div className="mb-12 border-b border-neutral-800 pb-8">
          <p className="text-brand-gold text-[11px] font-semibold uppercase tracking-[0.25em] mb-2">
            {matchedBrand?.category || "Featured Brand"}
          </p>
          <h1 className="font-serif text-4xl md:text-5xl text-white mb-4">
            {brandName}
          </h1>
          <p className="font-sans text-brand-silver text-sm tracking-wide">
            Explore our curated selection of {brandName} products for professional jewelers and collectors.
          </p>
        </div>

        {products.length > 0 ? (
          <AnimatedProductGrid products={products} />
        ) : (
          <div className="py-20 flex flex-col items-center justify-center text-center border border-dashed border-neutral-800 rounded-lg bg-brand-dark/30">
            <p className="text-brand-silver text-lg mb-2">
              No {brandName} products listed yet.
            </p>
            <p className="text-neutral-500 text-sm mb-6">
              Add items under the brand &ldquo;{brandName}&rdquo; from your admin panel to showcase them here.
            </p>
            <Link
              href="/collections"
              className="px-6 py-3 bg-brand-gold text-brand-black font-sans text-xs uppercase tracking-widest font-semibold rounded-sm hover:bg-white transition-colors"
            >
              Browse All Collections
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
