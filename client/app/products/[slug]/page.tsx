
import { notFound } from "next/navigation";
import Link from "next/link";
import { getProduct } from "@/lib/api";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProductPage({
  params,
}: ProductPageProps) {
  const { slug } = await params;

  let product;

  try {
    product = await getProduct(slug);
  } catch {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white px-6 py-16 md:px-12">
      <div className="mx-auto max-w-7xl">

        <Link
          href="/shop"
          className="mb-10 inline-block text-sm text-gray-500 hover:text-black"
        >
          ← Back to Shop
        </Link>

        <div className="grid gap-12 md:grid-cols-2">

          {/* PRODUCT IMAGE */}
          <div className="aspect-[4/5] overflow-hidden bg-gray-100">
            {product.images?.[0] ? (
              <img
                src={product.images[0]}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-gray-400">
                No image available
              </div>
            )}
          </div>

          {/* PRODUCT INFORMATION */}
          <div className="flex flex-col justify-center">

            <p className="mb-4 text-sm uppercase tracking-[0.2em] text-gray-500">
              {product.category}
            </p>

            <h1 className="text-3xl font-bold text-black md:text-5xl">
              {product.name}
            </h1>

            <p className="mt-5 text-xl font-semibold text-black">
              AED {(product.priceFils / 100).toFixed(2)}
            </p>

            <p className="mt-8 leading-7 text-gray-600">
              {product.description}
            </p>

            <div className="mt-8 space-y-3 border-t border-gray-200 pt-6 text-sm">

              <p>
                <span className="font-semibold">Size:</span>{" "}
                {product.size || "One size"}
              </p>

              <p>
                <span className="font-semibold">Condition:</span>{" "}
                {product.condition}
              </p>

              <p>
                <span className="font-semibold">Availability:</span>{" "}
                {product.stock > 0 ? "In stock" : "Sold out"}
              </p>

            </div>

            <button
              type="button"
              disabled={product.stock <= 0}
              className="mt-10 w-full bg-black px-8 py-4 text-sm font-semibold uppercase tracking-widest text-white transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:bg-gray-400"
            >
              {product.stock > 0 ? "Add to Cart — Coming Soon" : "Sold Out"}
            </button>

          </div>

        </div>
      </div>
    </main>
  );
}
