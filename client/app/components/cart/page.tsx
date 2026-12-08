
"use client";

import Link from "next/link";
import CartItem from "@/app/components/cart/CartItem";
import { useCart } from "@/app/components/cart/CartProvider";

export default function CartPage() {
  const {
    items,
    itemCount,
    subtotal,
    isLoaded,
    clearCart,
  } = useCart();

  const formatPrice = (priceFils: number) =>
    new Intl.NumberFormat("en-AE", {
      style: "currency",
      currency: "AED",
    }).format(priceFils / 100);

  // Prevent displaying incorrect cart contents before localStorage loads
  if (!isLoaded) {
    return (
      <main className="flex min-h-screen items-center justify-center px-6">
        <p className="text-sm text-gray-500">
          Loading your shopping bag...
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen px-6 py-16 md:px-12">

      {/* PAGE HEADER */}
      <section className="mb-12">
        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-gray-500">
          Thrift Again Collection
        </p>

        <h1 className="text-4xl font-bold uppercase md:text-6xl">
          Your Shopping Bag
        </h1>

        <p className="mt-4 text-sm text-gray-500">
          Review your selected vintage pieces before checkout.
        </p>
      </section>

      {items.length === 0 ? (

        /* EMPTY CART */
        <section className="flex min-h-[400px] flex-col items-center justify-center border-y border-gray-200 text-center">

          <h2 className="text-2xl font-semibold uppercase">
            Your Bag Is Empty
          </h2>

          <p className="mt-4 max-w-sm text-sm leading-6 text-gray-500">
            Looks like you haven't discovered your next favorite
            vintage piece yet.
          </p>

          <Link
            href="/shop"
            className="mt-8 bg-black px-10 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-gray-800"
          >
            Explore Collection
          </Link>

        </section>

      ) : (

        /* CART CONTENT */
        <section className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_360px]">

          {/* CART ITEMS */}
          <div>

            <div className="mb-2 flex items-center justify-between border-b border-gray-200 pb-4">
              <p className="text-sm font-medium uppercase tracking-wider">
                Shopping Bag ({itemCount})
              </p>

              <button
                type="button"
                onClick={clearCart}
                className="text-xs uppercase tracking-wider text-gray-500 underline underline-offset-4 hover:text-black"
              >
                Clear Bag
              </button>
            </div>

            <div>
              {items.map((item) => (
                <CartItem
                  key={item.product._id}
                  item={item}
                />
              ))}
            </div>

            <Link
              href="/shop"
              className="mt-8 inline-block text-xs uppercase tracking-wider underline underline-offset-4 hover:text-gray-500"
            >
              ← Continue Shopping
            </Link>

          </div>

          {/* ORDER SUMMARY */}
          <aside className="h-fit border border-gray-200 p-6 md:p-8">

            <h2 className="mb-8 text-lg font-semibold uppercase tracking-wider">
              Order Summary
            </h2>

            <div className="space-y-5 border-b border-gray-200 pb-6">

              <div className="flex justify-between text-sm">
                <span className="text-gray-500">
                  Items ({itemCount})
                </span>

                <span>{formatPrice(subtotal)}</span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-gray-500">
                  Shipping
                </span>

                <span className="text-xs text-gray-500">
                  Calculated at checkout
                </span>
              </div>

            </div>

            <div className="flex justify-between py-6">
              <span className="text-sm font-semibold uppercase">
                Subtotal
              </span>

              <span className="text-lg font-semibold">
                {formatPrice(subtotal)}
              </span>
            </div>

            <button
              type="button"
              disabled
              className="w-full cursor-not-allowed bg-gray-400 px-6 py-5 text-xs font-semibold uppercase tracking-[0.2em] text-white"
            >
              Checkout Coming Soon
            </button>

            <p className="mt-5 text-center text-xs leading-5 text-gray-500">
              Shipping fees and final order details will be
              confirmed during checkout.
            </p>

          </aside>

        </section>
      )}

    </main>
  );
}
