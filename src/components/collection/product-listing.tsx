import Link from "next/link";
import { ProductCard } from "@/components/product/product-card";
import type { Product } from "@/lib/products";

type Props = {
  products: Product[];
  emptyMessage?: string;
};

/** Product count + grid, with an empty state. */
export function ProductListing({ products, emptyMessage = "New pieces are on their way. Check back soon." }: Props) {
  return (
    <section aria-label="Products" className="container-page border-t pt-6 pb-section">
      {products.length > 0 ? (
        <>
          <p className="mb-6 text-2xs tracking-label text-muted uppercase tabular-nums md:mb-8">
            {products.length} {products.length === 1 ? "piece" : "pieces"}
          </p>
          <ul className="product-grid">
            {products.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        </>
      ) : (
        <div className="flex flex-col items-start gap-6 py-10">
          <p className="text-sm text-muted">{emptyMessage}</p>
          <Link href="/" className="btn btn-secondary">
            Back to home
          </Link>
        </div>
      )}
    </section>
  );
}
