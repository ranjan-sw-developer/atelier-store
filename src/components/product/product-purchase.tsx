"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { useCartUI } from "@/components/cart/cart-provider";
import { authClient } from "@/lib/auth-client";
import { addToCart } from "@/lib/cart-actions";

type Props = {
  productId: number;
  productName: string;
  /** Cached (possibly stale) stock — the server re-checks live stock on add */
  stock: number;
  sizes: string[];
};

/**
 * Size selection + add to bag. Opens the bag drawer on success.
 * Only signed-in shoppers have a bag: others are sent to sign in and brought back here.
 * (The session here is a UI hint; addToCart enforces it on the server.)
 */
export function ProductPurchase({ productId, productName, stock, sizes }: Props) {
  const { openCart } = useCartUI();
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending: sessionPending } = authClient.useSession();
  const signedOut = !sessionPending && !session;
  const [pending, startTransition] = useTransition();
  const [size, setSize] = useState<string | null>(null);
  const [sizeError, setSizeError] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [added, setAdded] = useState(false);

  const soldOut = stock <= 0;
  const needsSize = sizes.length > 0;

  return (
    <form
      className="flex flex-col gap-6"
      onSubmit={(event) => {
        event.preventDefault();
        if (pending) return;
        const signIn = () => router.push(`/sign-in?next=${encodeURIComponent(pathname)}`);
        if (signedOut) {
          signIn();
          return;
        }
        if (needsSize && !size) {
          setSizeError(true);
          return;
        }
        setError(null);
        setAdded(false);
        startTransition(async () => {
          const result = await addToCart(productId, size);
          if (result.ok) {
            setAdded(true);
            openCart();
          } else if (result.code === "UNAUTHENTICATED") {
            signIn();
          } else {
            setError(result.error);
          }
        });
      }}
    >
      {needsSize ? (
        <fieldset className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <legend className="text-label">Size</legend>
            <span className="text-sm text-muted">{size ?? "Select a size"}</span>
          </div>
          <div className="grid grid-cols-5 gap-1">
            {sizes.map((label) => (
              <label key={label} className="relative">
                <input
                  type="radio"
                  name="size"
                  value={label}
                  disabled={soldOut}
                  checked={size === label}
                  onChange={() => {
                    setSize(label);
                    setSizeError(false);
                    setError(null);
                    setAdded(false);
                  }}
                  className="peer sr-only"
                />
                <span
                  className="flex h-11 cursor-pointer items-center justify-center border border-line text-sm tabular-nums transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink peer-disabled:cursor-not-allowed peer-disabled:text-muted peer-disabled:line-through hover:border-ink peer-disabled:hover:border-line"
                >
                  {label}
                </span>
              </label>
            ))}
          </div>
          {sizeError ? (
            <p role="alert" className="text-sm text-sale">
              Please select a size.
            </p>
          ) : null}
        </fieldset>
      ) : null}

      <div className="flex flex-col gap-3">
        <button type="submit" className="btn btn-primary btn-block" disabled={soldOut} aria-disabled={pending}>
          {soldOut ? "Out of stock" : pending ? "Adding…" : signedOut ? "Sign in to add to bag" : "Add to bag"}
        </button>

        {signedOut && !soldOut ? (
          <p className="text-sm text-muted">You&apos;ll need an account to save pieces to your bag.</p>
        ) : null}

        {error ? (
          <p role="alert" className="text-sm text-sale">
            {error}
          </p>
        ) : null}

        <p role="status" className={added ? "text-sm" : "sr-only"}>
          {added ? `${productName}${size ? `, size ${size},` : ""} added to your bag.` : ""}
        </p>
      </div>
    </form>
  );
}
