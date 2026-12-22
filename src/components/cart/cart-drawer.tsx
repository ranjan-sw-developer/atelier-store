"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { CloseIcon } from "@/components/icons";
import { useCartUI } from "./cart-provider";

/** Right-hand bag panel. Mirrors the mobile menu's dialog behaviour. */
export function CartDrawer({ children }: { children: ReactNode }) {
  const { isOpen, closeCart } = useCartUI();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [isOpen, closeCart]);

  return (
    <div
      id="bag-drawer"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bag-drawer-title"
      className={`fixed inset-0 z-50 ${isOpen ? "visible" : "invisible"}`}
    >
      <div
        className={`absolute inset-0 bg-ink/40 transition-opacity ${isOpen ? "opacity-100" : "opacity-0"}`}
        onClick={closeCart}
      />
      <div
        className={`absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-paper transition-transform duration-300 ease-atelier ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-14 shrink-0 items-center justify-between border-b px-gutter lg:h-18">
          <h2 id="bag-drawer-title" className="text-label">
            Your bag
          </h2>
          <button
            ref={closeRef}
            type="button"
            className="-mr-2 inline-flex size-11 items-center justify-center"
            aria-label="Close bag"
            onClick={closeCart}
          >
            <CloseIcon />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
