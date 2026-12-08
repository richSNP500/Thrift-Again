
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import type { Product } from "@/lib/api";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  isLoaded: boolean;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(
  undefined
);

const STORAGE_KEY = "thrift-again-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load saved cart
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(STORAGE_KEY);

      if (savedCart) {
        const parsedCart: CartItem[] = JSON.parse(savedCart);

        if (Array.isArray(parsedCart)) {
          setItems(parsedCart);
        }
      }
    } catch (error) {
      console.error("Failed to load cart:", error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save cart whenever it changes
  useEffect(() => {
    if (!isLoaded) return;

    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, isLoaded]);

  // Add product
  const addToCart = useCallback(
    (product: Product, quantity = 1) => {
      if (!product.isAvailable || product.stock <= 0) return;

      setItems((currentItems) => {
        const existing = currentItems.find(
          (item) => item.product._id === product._id
        );

        const currentQuantity = existing?.quantity ?? 0;
        const nextQuantity = Math.min(
          currentQuantity + Math.max(1, quantity),
          product.stock
        );

        if (existing) {
          return currentItems.map((item) =>
            item.product._id === product._id
              ? { ...item, quantity: nextQuantity }
              : item
          );
        }

        return [
          ...currentItems,
          { product, quantity: Math.min(Math.max(1, quantity), product.stock) },
        ];
      });
    },
    []
  );

  // Remove product
  const removeFromCart = useCallback((productId: string) => {
    setItems((currentItems) =>
      currentItems.filter((item) => item.product._id !== productId)
    );
  }, []);

  // Update quantity
  const updateQuantity = useCallback(
    (productId: string, quantity: number) => {
      setItems((currentItems) =>
        currentItems
          .map((item) => {
            if (item.product._id !== productId) return item;

            return {
              ...item,
              quantity: Math.min(
                Math.max(1, quantity),
                item.product.stock
              ),
            };
          })
          .filter((item) => item.quantity > 0)
      );
    },
    []
  );

  // Clear cart
  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const itemCount = useMemo(
    () => items.reduce((total, item) => total + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () =>
      items.reduce(
        (total, item) =>
          total + item.product.priceFils * item.quantity,
        0
      ),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      itemCount,
      subtotal,
      isLoaded,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
    }),
    [
      items,
      itemCount,
      subtotal,
      isLoaded,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
    ]
  );

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}
