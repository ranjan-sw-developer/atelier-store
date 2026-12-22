"use client";

import type { ReactNode } from "react";
import { BagIcon } from "@/components/icons";
import { useCartUI } from "./cart-provider";

/** Header bag trigger. `count` is a server-rendered slot (see BagCount). */
export function BagButton({ count }: { count: ReactNode }) {
  const { isOpen, openCart } = useCartUI();

  return (
    <button
      type="button"
      className="relative inline-flex size-11 cursor-pointer items-center justify-center"
      aria-haspopup="dialog"
      aria-expanded={isOpen}
      aria-controls="bag-drawer"
      onClick={openCart}
    >
      <BagIcon />
      <span className="sr-only">Shopping bag</span>
      {count}
    </button>
  );
}
