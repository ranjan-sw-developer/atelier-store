"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useTransition } from "react";
import { removeCartLine, updateCartLine, type CartActionResult } from "@/lib/cart-actions";
import type { CartLine } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { getStockState } from "@/lib/stock";
import { useCartUI } from "./cart-provider";

const stepperButton =
  "inline-flex size-9 cursor-pointer items-center justify-center text-base leading-none transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:text-muted disabled:hover:bg-transparent";

export function CartLineItem({ line }: { line: CartLine }) {
  const { closeCart } = useCartUI();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const soldOut = line.quantity === 0;
  const lowStock = !soldOut && getStockState(line.stock) === "low_stock";

  const run = (action: () => Promise<CartActionResult>) => {
    setError(null);
    startTransition(async () => {
      const result = await action();
      if (!result.ok) setError(result.error);
    });
  };

  const setQuantity = (quantity: number) => run(() => updateCartLine(line.productId, line.size, quantity));

  return (
    <li className={`flex gap-4 py-6 transition-opacity ${pending ? "opacity-50" : ""}`} aria-busy={pending}>
      <Link
        href={`/products/${line.slug}`}
        onClick={closeCart}
        tabIndex={-1}
        aria-hidden="true"
        className="media-frame aspect-product w-20 shrink-0 sm:w-24"
      >
        <Image
          src={line.image.src}
          alt=""
          fill
          sizes="96px"
          className={soldOut ? "opacity-60" : undefined}
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-sm">
            <Link href={`/products/${line.slug}`} onClick={closeCart} className="link-quiet">
              {line.name}
            </Link>
          </h3>
          <p className="shrink-0 text-sm tabular-nums">
            {soldOut ? formatPrice(line.price) : formatPrice(line.price * line.quantity)}
          </p>
        </div>

        <p className="mt-1 text-sm text-muted">
          {line.color}
          {line.size ? ` · Size ${line.size}` : null}
        </p>

        {soldOut ? (
          <p className="mt-1 text-sm text-muted">Sold out — remove to continue</p>
        ) : lowStock ? (
          <p className="mt-1 text-sm text-accent">Only {line.stock} left</p>
        ) : null}

        <div className="mt-auto flex items-center justify-between gap-4 pt-4">
          {soldOut ? (
            <span />
          ) : (
            <div className="flex items-center border" role="group" aria-label={`Quantity, ${line.name}`}>
              <button
                type="button"
                className={stepperButton}
                aria-label="Decrease quantity"
                disabled={pending || line.quantity <= 1}
                onClick={() => setQuantity(line.quantity - 1)}
              >
                −
              </button>
              <span className="w-8 text-center text-sm tabular-nums" aria-live="polite">
                {line.quantity}
              </span>
              <button
                type="button"
                className={stepperButton}
                aria-label="Increase quantity"
                disabled={pending || line.quantity >= line.maxQuantity}
                onClick={() => setQuantity(line.quantity + 1)}
              >
                +
              </button>
            </div>
          )}

          <button
            type="button"
            className="link-quiet cursor-pointer text-2xs tracking-label text-muted uppercase hover:text-ink"
            disabled={pending}
            onClick={() => run(() => removeCartLine(line.productId, line.size))}
          >
            Remove<span className="sr-only"> {line.name}</span>
          </button>
        </div>

        {error ? (
          <p role="alert" className="mt-2 text-sm text-sale">
            {error}
          </p>
        ) : null}
      </div>
    </li>
  );
}
