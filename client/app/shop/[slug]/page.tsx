
import { Suspense } from "react";
import { notFound } from "next/navigation";
import {
  getProductBySlug,
  formatPrice,
} from "@/lib/api";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// This component handles the dynamic route parameter
// and retrieves the product from the backend.
async function ProductContent({
  params,
}: ProductPageProps) {
  const { slug } = await params;

  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen px-6 py-16 md:px-12">

      <div className="grid grid-cols-1 gap-12 md:grid-cols-2">

        {/* PRODUCT IMAGE */}
        <div className="bg-gray-100">
          {product.images?.length > 0 ? (
            <img
              src={product.images[0]}
              alt={product.name}
              className="h-full max-h-[750px] w-full object-cover"
            />
          ) : (
            <div className="flex aspect-[4/5] items-center justify-center text-sm text-gray-400">
              No Image Available
            </div>
          )}
        </div>

        {/* PRODUCT INFORMATION */}
        <div className="flex flex-col justify-center">

          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-gray-500">
            Thrift Again Collection
          </p>

          <h1 className="text-3xl font-bold uppercase md:text-5xl">
            {product.name}
          </h1>

          <p className="mt-5 text-xl">
            {formatPrice(product.priceFils)}
          </p>

          <div className="my-8 space-y-4 border-y border-gray-200 py-6 text-sm">

            <div className="flex justify-between">
              <span className="text-gray-500">Category</span>
              <span className="uppercase">{product.category}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">Size</span>
              <span>{product.size}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">Condition</span>
              <span className="uppercase">
                {product.condition}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">Availability</span>
              <span>
                {product.isAvailable && product.stock > 0
                  ? "In Stock"
                  : "Sold Out"}
              </span>
            </div>

          </div>

          <div className="mb-8">
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider">
              Description
            </h2>

            <p className="text-sm leading-7 text-gray-600">
              {product.description}
            </p>
          </div>

          {/* ADD TO CART - FUNCTIONALITY COMING NEXT */}
          <button
            type="button"
            disabled={!product.isAvailable || product.stock <= 0}
            className="w-full bg-black px-8 py-5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-400"
          >
            {product.isAvailable && product.stock > 0
              ? "Add to Cart"
              : "Sold Out"}
          </button>

        </div>
      </div>

    </main>
  );
}

// Outer page: Suspense boundary
export default function ProductPage({
  params,
}: ProductPageProps) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen px-6 py-16 md:px-12">
          <p className="text-sm text-gray-500">
            Loading product details...
          </p>
        </main>
      }
    >
      <ProductContent params={params} />
    </Suspense>
  );
}
