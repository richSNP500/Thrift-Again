"use client";

import type { CartItem as CartItemType } from "./CartProvider";
import { useCart } from "./CartProvider";

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCart();

  const { product, quantity } = item;

  const price = (product.priceFils / 100).toFixed(2);

  return (
    <div className="grid grid-cols-[100px_1fr] gap-5 border-b border-gray-200 py-6 sm:grid-cols-[140px_1fr_auto]">

      {/* PRODUCT IMAGE */}
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
        {product.images?.[0] ? (
          <img
            src={product.images[0]}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-gray-400">
            No Image
          </div>
        )}
      </div>

      {/* PRODUCT DETAILS */}
      <div className="flex flex-col justify-between py-1">

        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-gray-500">
            {product.category}
          </p>

          <h3 className="mt-2 text-sm font-semibold uppercase">
            {product.name}
          </h3>

          <p className="mt-2 text-xs text-gray-500">
            Size: {product.size}
          </p>

          <p className="mt-1 text-xs text-gray-500">
            Condition: {product.condition}
          </p>

          <p className="mt-3 text-sm font-medium">
            AED {price}
          </p>
        </div>

        {/* QUANTITY AND REMOVE */}
        <div className="mt-5 flex flex-wrap items-center gap-5">

          <div className="flex items-center border border-gray-300">
            <button
              type="button"
              onClick={() =>
                updateQuantity(product._id, quantity - 1)
              }
              disabled={quantity <= 1}
              className="px-3 py-2 text-sm disabled:opacity-30"
              aria-label={`Decrease quantity of ${product.name}`}
            >
              −
            </button>

            <span className="min-w-8 text-center text-xs">
              {quantity}
            </span>

            <button
              type="button"
              onClick={() =>
                updateQuantity(product._id, quantity + 1)
              }
              disabled={quantity >= product.stock}
              className="px-3 py-2 text-sm disabled:opacity-30"
              aria-label={`Increase quantity of ${product.name}`}
            >
              +
            </button>
          </div>

          <button
            type="button"
            onClick={() => removeFromCart(product._id)}
            className="text-xs uppercase tracking-wider text-gray-500 underline underline-offset-4 hover:text-black"
          >
            Remove
          </button>

        </div>
      </div>

      {/* LINE TOTAL */}
      <div className="col-span-2 flex items-center justify-between sm:col-span-1 sm:block sm:pt-1 sm:text-right">
        <span className="text-xs text-gray-500 sm:hidden">
          Subtotal
        </span>

        <p className="text-sm font-semibold">
          AED {((product.priceFils * quantity) / 100).toFixed(2)}
        </p>
      </div>

    </div>
  );
}
