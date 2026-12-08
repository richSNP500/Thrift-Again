
import { Suspense } from "react";
import { getProducts } from "@/lib/api";
import type { Product } from "@/lib/api";
import ShopCatalog from "@/app/components/products/ShopCatalog";

async function ShopContent() {
  let products: Product[] = [];
  let error = false;

  try {
    products = await getProducts();
  } catch (err) {
    console.error("Failed to retrieve products:", err);
    error = true;
  }

  return (
    <main className="min-h-screen px-6 py-16 md:px-12">

      {/* PAGE HEADER */}
      <section className="mb-12">
        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-gray-500">
          Thrift Again Collection
        </p>

        <h1 className="text-4xl font-bold uppercase md:text-6xl">
          Shop All
        </h1>

        <p className="mt-4 text-sm text-gray-500">
          Discover vintage pieces and timeless styles.
        </p>
      </section>

      {/* PRODUCTS */}
      {error ? (
        <p className="py-20 text-center">
          Unable to load products. Please try again.
        </p>
      ) : (
        <ShopCatalog products={products} />
      )}

    </main>
  );
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen px-6 py-16 md:px-12">
          <p className="text-sm text-gray-500">
            Loading Thrift Again collection...
          </p>
        </main>
      }
    >
      <ShopContent />
    </Suspense>
  );
}
