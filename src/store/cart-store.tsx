"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { CartItem, Product } from "@/lib/types";

type CartContextValue = {
  items: CartItem[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  updateQty: (productId: string, qty: number) => void;
  clearCart: () => void;
  itemCount: number;
  subtotalKobo: number;
};

const STORAGE_KEY = "marketflow.cart";

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    if (typeof window === "undefined") {
      return [];
    }
    const cached = localStorage.getItem(STORAGE_KEY);
    return cached ? (JSON.parse(cached) as CartItem[]) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const value = useMemo<CartContextValue>(() => {
    const addItem = (product: Product) => {
      setItems((current) => {
        const existing = current.find((item) => item.productId === product.id);
        if (existing) {
          return current.map((item) =>
            item.productId === product.id ? { ...item, qty: item.qty + 1 } : item,
          );
        }
        return [
          ...current,
          {
            productId: product.id,
            title: product.title,
            unitPriceKobo: product.priceKobo,
            qty: 1,
            currency: product.currency,
            vendorName: product.vendorName,
          },
        ];
      });
    };

    const removeItem = (productId: string) => {
      setItems((current) => current.filter((item) => item.productId !== productId));
    };

    const updateQty = (productId: string, qty: number) => {
      if (qty <= 0) {
        removeItem(productId);
        return;
      }
      setItems((current) =>
        current.map((item) => (item.productId === productId ? { ...item, qty } : item)),
      );
    };

    const clearCart = () => setItems([]);
    const itemCount = items.reduce((sum, item) => sum + item.qty, 0);
    const subtotalKobo = items.reduce((sum, item) => sum + item.qty * item.unitPriceKobo, 0);

    return { items, addItem, removeItem, updateQty, clearCart, itemCount, subtotalKobo };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
