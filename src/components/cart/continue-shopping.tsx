"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useCartUI } from "./cart-provider";

/** Closes the bag drawer, optionally navigating somewhere. */
export function ContinueShopping({
  href,
  className,
  children,
}: {
  href?: string;
  className?: string;
  children: ReactNode;
}) {
  const { closeCart } = useCartUI();

  if (href) {
    return (
      <Link href={href} className={className} onClick={closeCart}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={className} onClick={closeCart}>
      {children}
    </button>
  );
}
