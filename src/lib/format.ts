const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

/** Format a price stored in minor units (cents). */
export function formatPrice(cents: number) {
  return currency.format(cents / 100);
}
