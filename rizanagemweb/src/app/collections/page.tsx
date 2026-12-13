import { getAllMergedProducts } from "@/lib/productService";
import FilteredProductGrid from "@/components/FilteredProductGrid";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function CollectionsPage() {
  const products = await getAllMergedProducts();

  return (
    <div className="w-full bg-brand-black min-h-screen pt-32 pb-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Page Header */}
        <div className="flex flex-col items-center justify-center text-center mb-16">
          <h1 className="font-serif text-4xl md:text-5xl text-white mb-4">
            Discover Our Finest Collection
          </h1>
          <p className="font-sans text-brand-silver max-w-2xl text-sm leading-relaxed mb-6">
            Exquisite jewelry, rare gemstones, precious metals, and precision tools for true craftsmanship.
          </p>
          <div className="w-12 h-[1px] bg-brand-gold"></div>
        </div>

        {/* Filterable & Animated Client Component */}
        <FilteredProductGrid products={products} />

      </div>
    </div>
  );
}
