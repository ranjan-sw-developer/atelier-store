"use client";

import { useState } from "react";

type Props = {
  productName: string;
  stock: number;
  sizes: string[];
};

/**
 * Size selection + add to bag.
 * UI only — there is no cart yet; submitting just confirms the selection.
 */
export function ProductPurchase({ productName, stock, sizes }: Props) {
  const [size, setSize] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const [added, setAdded] = useState(false);

  const soldOut = stock <= 0;
  const needsSize = sizes.length > 0;

  return (
    <form
      className="flex flex-col gap-6"
      onSubmit={(event) => {
        event.preventDefault();
        if (needsSize && !size) {
          setError(true);
          return;
        }
        // TODO: add to cart once the cart is implemented
        setAdded(true);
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
                    setError(false);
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
          {error ? (
            <p role="alert" className="text-sm text-sale">
              Please select a size.
            </p>
          ) : null}
        </fieldset>
      ) : null}

      <button type="submit" className="btn btn-primary btn-block" disabled={soldOut}>
        {soldOut ? "Out of stock" : "Add to bag"}
      </button>

      {added ? (
        <p role="status" className="text-sm">
          {productName}
          {size ? `, size ${size},` : ""} added to your bag.
        </p>
      ) : null}
    </form>
  );
}
