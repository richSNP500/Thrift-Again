import Link from "next/link";
import { getProducts, type Product } from "@/lib/api";

export default async function ShopPage() {
  let products: Product[] = [];
  let hasError = false;

  try {
    const response = await getProducts({
      page: 1,
      limit: 20,
      sort: "newest",
    });

    products = response.products;
  } catch (error) {
    console.error("Failed to fetch products:", error);
    hasError = true;
  }

  return (
    <main className="min-h-screen bg-white px-6 py-16 md:px-12">

      <div className="mx-auto max-w-7xl">

        {/* PAGE HEADER */}
        <div className="mb-12">
          <p className="mb-3 text-sm uppercase tracking-[0.25em] text-gray-500">
            Thrift Again Collection
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-black md:text-6xl">
            Shop All
          </h1>

          <p className="mt-4 text-gray-500">
            Discover timeless pieces and unique vintage finds.
          </p>
        </div>

        {/* ERROR STATE */}
        {hasError && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-red-700">
            Unable to load products. Please try again later.
          </div>
        )}

        {/* EMPTY STATE */}
        {!hasError && products.length === 0 && (
          <div className="rounded-lg border border-gray-200 py-20 text-center">
            <h2 className="text-xl font-semibold text-black">
              No products available yet.
            </h2>

            <p className="mt-3 text-gray-500">
              Check back soon for new arrivals.
            </p>
          </div>
        )}

        {/* PRODUCT GRID */}
        {!hasError && products.length > 0 && (
          <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">

            {products.map((product) => (
              <Link
                key={product._id}
                href={`/products/${product.slug}`}
                className="group"
              >

                {/* PRODUCT IMAGE */}
                <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">

                  {product.images?.[0] ? (
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-sm text-gray-400">
                      No image available
                    </div>
                  )}

                  {product.isFeatured && (
                    <span className="absolute left-3 top-3 bg-black px-3 py-1 text-xs uppercase tracking-wider text-white">
                      Featured
                    </span>
                  )}

                </div>

                {/* PRODUCT DETAILS */}
                <div className="mt-4 space-y-1">

                  <h2 className="font-medium text-black transition-colors group-hover:text-gray-500">
                    {product.name}
                  </h2>

                  <p className="text-sm capitalize text-gray-500">
                    {product.category.replaceAll("-", " ")}
                  </p>

                  <p className="pt-1 text-sm font-semibold text-black">
                    AED {(product.priceFils / 100).toFixed(2)}
                  </p>

                  {product.stock === 1 && (
                    <p className="text-xs text-gray-500">
                      Only 1 available
                    </p>
                  )}

                </div>

              </Link>
            ))}

          </div>
        )}

      </div>

    </main>
  );
}
