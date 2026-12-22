"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCartUI } from "./cart-provider";

/** Bag drawer body for signed-out visitors. Returns them to the current page after auth. */
export function SignInPrompt() {
  const { closeCart } = useCartUI();
  const pathname = usePathname();
  const next = encodeURIComponent(pathname);

  return (
    <div className="flex flex-1 flex-col items-start gap-6 px-gutter py-10">
      <p className="heading-display text-display-sm">Sign in to start your bag.</p>
      <p className="text-sm text-muted">Your bag is saved to your account, so you&apos;ll need to sign in first.</p>
      <div className="flex w-full flex-col gap-3">
        <Link href={`/sign-in?next=${next}`} className="btn btn-primary btn-block" onClick={closeCart}>
          Sign in
        </Link>
        <Link href={`/sign-up?next=${next}`} className="btn btn-secondary btn-block" onClick={closeCart}>
          Create an account
        </Link>
      </div>
    </div>
  );
}
