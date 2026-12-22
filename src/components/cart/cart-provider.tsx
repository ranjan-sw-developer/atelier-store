"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

type CartUI = {
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
};

const CartUIContext = createContext<CartUI | null>(null);

/** Bag drawer open/closed state. Bag contents are server-rendered (see cart-contents.tsx). */
export function CartProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const value = useMemo(
    () => ({ isOpen, openCart: () => setIsOpen(true), closeCart: () => setIsOpen(false) }),
    [isOpen],
  );
  return <CartUIContext value={value}>{children}</CartUIContext>;
}

export function useCartUI() {
  const context = useContext(CartUIContext);
  if (!context) throw new Error("useCartUI must be used inside <CartProvider>");
  return context;
}
