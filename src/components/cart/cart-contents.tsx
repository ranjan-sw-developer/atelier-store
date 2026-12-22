import { getCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { CartLineItem } from "./cart-line-item";
import { ContinueShopping } from "./continue-shopping";
import { SignInPrompt } from "./sign-in-prompt";

/** Bag drawer body. Reads the bag cookie: render inside <Suspense>. */
export async function CartContents() {
  const { signedIn, lines, count, subtotal } = await getCart();

  if (!signedIn) return <SignInPrompt />;

  if (lines.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-start gap-6 px-gutter py-10">
        <p className="heading-display text-display-sm">Your bag is empty.</p>
        <p className="text-sm text-muted">Pieces you add will appear here.</p>
        <ContinueShopping href="/collections/new-in" className="btn btn-secondary">
          Shop new arrivals
        </ContinueShopping>
      </div>
    );
  }

  const hasSoldOut = lines.some((line) => line.quantity === 0);

  return (
    <>
      <div className="flex-1 overflow-y-auto overscroll-contain px-gutter">
        <p className="pt-6 text-2xs tracking-label text-muted uppercase tabular-nums">
          {count} {count === 1 ? "piece" : "pieces"}
        </p>
        <ul className="divide-y">
          {lines.map((line) => (
            <CartLineItem key={line.key} line={line} />
          ))}
        </ul>
      </div>

      <div className="flex shrink-0 flex-col gap-4 border-t px-gutter py-6">
        <dl className="flex flex-col gap-2 text-sm">
          <div className="flex justify-between">
            <dt>Subtotal</dt>
            <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
          </div>
          <div className="flex justify-between text-muted">
            <dt>Shipping</dt>
            <dd>Complimentary</dd>
          </div>
        </dl>
        <p className="text-2xs text-muted">Taxes are calculated at checkout.</p>
        {/* Checkout isn't built yet */}
        <button type="button" className="btn btn-primary btn-block" disabled>
          Checkout — coming soon
        </button>
        {hasSoldOut ? <p className="text-sm text-muted">Remove sold-out pieces before checking out.</p> : null}
        <ContinueShopping className="btn btn-secondary btn-block">Continue shopping</ContinueShopping>
      </div>
    </>
  );
}

export function CartContentsSkeleton() {
  return (
    <div className="flex flex-1 flex-col gap-6 px-gutter py-6" aria-hidden="true">
      {[0, 1].map((i) => (
        <div key={i} className="flex gap-4">
          <div className="aspect-product w-20 animate-pulse bg-surface sm:w-24" />
          <div className="flex flex-1 flex-col gap-2">
            <div className="h-3 w-2/3 animate-pulse bg-surface" />
            <div className="h-3 w-1/3 animate-pulse bg-surface" />
          </div>
        </div>
      ))}
    </div>
  );
}
