
"use client";

import { useState } from "react";
import type { Product } from "@/lib/api";
import { useCart } from "./CartProvider";

interface AddToCartButtonProps {
  product: Product;
}

export default function AddToCartButton({
  product,
}: AddToCartButtonProps) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const unavailable =
    !product.isAvailable || product.stock <= 0;

  function handleAddToCart() {
    if (unavailable) return;

    addToCart(product);
    setAdded(true);

    window.setTimeout(() => {
      setAdded(false);
    }, 2000);
  }

  return (
    <button
      type="button"
      onClick={handleAddToCart}
      disabled={unavailable}
      className="w-full bg-black px-8 py-5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-400"
    >
      {unavailable
        ? "Sold Out"
        : added
          ? "Added to Cart"
          : "Add to Cart"}
    </button>
  );
}
