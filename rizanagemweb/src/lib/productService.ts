import { collection, doc, getDoc, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { PRODUCT_MENU_CATEGORIES, slugify } from "@/lib/catalogData";
import { CURATED_PRODUCTS, CatalogProduct } from "@/lib/seedProducts";

/**
 * Fetches live Firestore products (if accessible) and merges them with the built-in
 * curated starter catalog. Live Firestore/Admin products take priority and appear first.
 */
export async function getAllMergedProducts(): Promise<any[]> {
  let firestoreProducts: any[] = [];

  try {
    const querySnapshot = await getDocs(collection(db, "products"));
    firestoreProducts = querySnapshot.docs.map((d) => ({
      id: d.id,
      ...d.data(),
    }));
  } catch (error) {
    console.warn("Firestore read unavailable, using built-in curated catalog:", error);
  }

  const seenIds = new Set(firestoreProducts.map((p) => p.id));
  const seenCodes = new Set(
    firestoreProducts
      .map((p) => p.productCode?.toLowerCase?.())
      .filter(Boolean)
  );

  const fallbackProducts = CURATED_PRODUCTS.filter(
    (p) => !seenIds.has(p.id) && !seenCodes.has(p.productCode.toLowerCase())
  );

  return [...firestoreProducts, ...fallbackProducts];
}

/**
 * Resolves products matching a collection or category slug (supports both parent categories
 * like "metals", "tools", "jewelry", "gemstones" and specific subcategories like "welders" or "blue-sapphire").
 */
export async function getProductsByCollectionSlug(rawSlug: string): Promise<any[]> {
  const allProducts = await getAllMergedProducts();
  const target = slugify(rawSlug);

  // Find if rawSlug corresponds to a top-level category (e.g. "metals", "tools", "finished-jewelry", "jewelry")
  const parentCat = PRODUCT_MENU_CATEGORIES.find(
    (cat) =>
      cat.id === target ||
      slugify(cat.name) === target ||
      (target === "jewelry" && cat.id === "finished-jewelry")
  );

  const childSlugs = new Set<string>();
  if (parentCat) {
    childSlugs.add(parentCat.id);
    childSlugs.add(slugify(parentCat.name));
    parentCat.groups.forEach((g) => {
      g.items.forEach((item) => childSlugs.add(item.slug));
    });
  }

  return allProducts.filter((product: any) => {
    const prodCat = slugify(product.category || "");
    const prodMain = slugify(product.mainCategory || "");
    const prodTags: string[] = Array.isArray(product.tags)
      ? product.tags.map((t: string) => slugify(t))
      : [];

    if (prodCat === target || prodMain === target || prodTags.includes(target)) {
      return true;
    }

    if (parentCat) {
      if (
        childSlugs.has(prodCat) ||
        childSlugs.has(prodMain) ||
        prodTags.some((t) => childSlugs.has(t))
      ) {
        return true;
      }
    }

    return false;
  });
}

/**
 * Resolves products for a given brand slug (matches both Firestore and curated catalog).
 */
export async function getProductsByBrandSlug(brandSlug: string): Promise<any[]> {
  const allProducts = await getAllMergedProducts();
  const target = slugify(brandSlug);

  return allProducts.filter((product: any) => {
    if (!product.brand || typeof product.brand !== "string") return false;
    const itemBrandSlug = slugify(product.brand);
    return (
      itemBrandSlug === target ||
      itemBrandSlug.includes(target) ||
      target.includes(itemBrandSlug)
    );
  });
}

/**
 * Resolves a single product by Firestore document ID or curated catalog slug.
 */
export async function getProductByIdOrSlug(idOrSlug: string): Promise<any | null> {
  // 1. Check built-in curated catalog first if it matches an exact curated ID
  const curatedMatch: CatalogProduct | undefined = CURATED_PRODUCTS.find(
    (p) => p.id === idOrSlug
  );

  try {
    const docRef = doc(db, "products", idOrSlug);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    }
  } catch (error) {
    console.warn("Firestore single product read unavailable:", error);
  }

  return curatedMatch || null;
}
