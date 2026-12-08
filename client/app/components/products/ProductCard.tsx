
import Link from "next/link";
import type { Product } from "@/lib/api";

const formatPrice = (priceFils: number) =>
  `AED ${(priceFils / 100).toFixed(2)}`;

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({
  product,
}: ProductCardProps) {
  const image = product.images?.[0];

  return (
    <Link
      href={`/shop/${product.slug}`}
      className="group block"
    >
      {/* PRODUCT IMAGE */}
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
        {image ? (
          <img
            src={image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-gray-400">
            No image available
          </div>
        )}

        {/* FEATURED LABEL */}
        {product.isFeatured && (
          <span className="absolute left-3 top-3 bg-black px-3 py-1 text-xs uppercase tracking-wider text-white">
            Featured
          </span>
        )}

        {/* STOCK STATUS */}
        {!product.isAvailable && (
          <span className="absolute bottom-3 left-3 bg-white px-3 py-1 text-xs uppercase tracking-wider text-black">
            Sold out
          </span>
        )}
      </div>

      {/* PRODUCT INFORMATION */}
      <div className="mt-3 space-y-1">
        <h3 className="text-sm font-semibold uppercase tracking-wide">
          {product.name}
        </h3>

        <p className="text-xs uppercase text-gray-500">
          {product.category} / {product.size}
        </p>

        <p className="text-sm font-medium">
          {formatPrice(product.priceFils)}
        </p>
      </div>
    </Link>
  );
}
