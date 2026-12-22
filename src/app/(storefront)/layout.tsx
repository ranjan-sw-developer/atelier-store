import { Suspense } from "react";
import { CartContents, CartContentsSkeleton } from "@/components/cart/cart-contents";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { CartProvider } from "@/components/cart/cart-provider";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

export default function StorefrontLayout({ children }: LayoutProps<"/">) {
  return (
    <CartProvider>
      <a
        href="#main"
        className="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter />
      <CartDrawer>
        {/* The bag is per-visitor (cookie), so it streams in while the rest of the page stays prerendered */}
        <Suspense fallback={<CartContentsSkeleton />}>
          <CartContents />
        </Suspense>
      </CartDrawer>
    </CartProvider>
  );
}
