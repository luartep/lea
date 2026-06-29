"use client";

import { createContext, useContext, useMemo, useState, ReactNode } from "react";
import { Product } from "./types";

export interface OrderLine {
  product: Product;
  qty: number;
}

interface OrderContextValue {
  lines: OrderLine[];
  totalItems: number;
  totalPrice: number;
  add: (product: Product) => void;
  remove: (productId: string) => void;
  setQty: (productId: string, qty: number) => void;
  clear: () => void;
}

const OrderContext = createContext<OrderContextValue | null>(null);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<OrderLine[]>([]);

  function add(product: Product) {
    setLines((prev) => {
      const existing = prev.find((l) => l.product.id === product.id);
      if (existing) {
        return prev.map((l) =>
          l.product.id === product.id ? { ...l, qty: l.qty + 1 } : l
        );
      }
      return [...prev, { product, qty: 1 }];
    });
  }

  function remove(productId: string) {
    setLines((prev) => prev.filter((l) => l.product.id !== productId));
  }

  function setQty(productId: string, qty: number) {
    setLines((prev) => {
      if (qty <= 0) return prev.filter((l) => l.product.id !== productId);
      return prev.map((l) => (l.product.id === productId ? { ...l, qty } : l));
    });
  }

  function clear() {
    setLines([]);
  }

  const totalItems = useMemo(() => lines.reduce((sum, l) => sum + l.qty, 0), [lines]);
  const totalPrice = useMemo(
    () => lines.reduce((sum, l) => sum + (l.product.price ?? 0) * l.qty, 0),
    [lines]
  );

  return (
    <OrderContext.Provider value={{ lines, totalItems, totalPrice, add, remove, setQty, clear }}>
      {children}
    </OrderContext.Provider>
  );
}

export function useOrder() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error("useOrder debe usarse dentro de OrderProvider");
  return ctx;
}
