import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import FilteredProductGrid from "@/components/FilteredProductGrid";
import { getProductsByCollectionSlug } from "@/lib/productService";

export const dynamic = "force-dynamic";
export const revalidate = 0;

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function CollectionPage({ params }: PageProps) {
  const resolvedParams = await params;
  const rawId = resolvedParams.id || "";

  const formattedTitle = rawId
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const products = await getProductsByCollectionSlug(rawId);

  return (
    <main className="min-h-screen bg-brand-black pt-28 pb-24 text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <Link
          href="/collections"
          className="inline-flex items-center gap-2 text-brand-silver hover:text-brand-gold text-xs uppercase tracking-widest mb-8 transition-colors"
        >
          <ChevronLeft size={14} /> All Collections
        </Link>

        <div className="mb-12 border-b border-neutral-800 pb-8">
          <h1 className="font-serif text-4xl md:text-5xl text-white mb-4">
            {formattedTitle}
          </h1>
          <p className="font-sans text-brand-silver text-sm tracking-wide">
            Explore our curated selection of {formattedTitle.toLowerCase()} for master jewelers and collectors.
          </p>
        </div>

        {products.length > 0 ? (
          <FilteredProductGrid products={products} />
        ) : (
          <div className="py-20 flex flex-col items-center justify-center text-center border border-dashed border-neutral-800 rounded-lg bg-brand-dark/30">
            <p className="text-brand-silver text-lg mb-2">
              No products found in this category yet.
            </p>
            <p className="text-neutral-500 text-sm mb-6">
              Add items for {formattedTitle} from your admin panel to showcase them here.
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
