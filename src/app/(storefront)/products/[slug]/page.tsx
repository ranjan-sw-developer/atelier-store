import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SectionHeading } from "@/components/home/section-heading";
import { ProductAccordion } from "@/components/product/product-accordion";
import { ProductCard } from "@/components/product/product-card";
import { ProductGallery } from "@/components/product/product-gallery";
import { ProductPurchase } from "@/components/product/product-purchase";
import { StockStatus } from "@/components/product/stock-status";
import { formatPrice } from "@/lib/format";
import { getProductBySlug, getProductSlugs, getRelatedProducts } from "@/lib/products";

export async function generateStaticParams() {
  return (await getProductSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};
  return {
    title: `${product.name} — Atelier Store`,
    description: product.description,
    openGraph: { images: [{ url: product.image.src, alt: product.image.alt }] },
  };
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const related = await getRelatedProducts(product.id, product.categorySlug);

  return (
    <>
      <div className="lg:container-page lg:grid lg:grid-cols-12 lg:gap-12 lg:pt-6 lg:pb-section xl:gap-16">
        <div className="lg:col-span-7">
          <ProductGallery images={[product.image, ...product.gallery]} name={product.name} />
        </div>

        <div className="container-page pt-8 pb-section lg:col-span-5 lg:px-0 lg:pt-0 lg:pb-0">
          {/* Sticky info panel on desktop, offset below the sticky header */}
          <div className="flex flex-col gap-8 lg:sticky lg:top-[calc(var(--header-height)+2.5rem)] lg:pt-10">
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-2 text-2xs tracking-label text-muted uppercase">
                <li>
                  <Link href="/" className="link-quiet">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href={`/collections/${product.categorySlug}`} className="link-quiet">
                    {product.category}
                  </Link>
                </li>
              </ol>
            </nav>

            <div className="flex flex-col gap-4">
              {product.badge ? <p className="text-label text-accent">{product.badge}</p> : null}
              <h1 className="heading-display text-display-sm">{product.name}</h1>
              <p className="text-base tabular-nums">{formatPrice(product.price)}</p>
            </div>

            <dl className="flex flex-col gap-2 text-sm">
              <div className="flex gap-2">
                <dt className="text-muted">Color</dt>
                <dd>{product.color}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-muted">Category</dt>
                <dd>{product.category}</dd>
              </div>
            </dl>

            <StockStatus stock={product.stock} />

            <ProductPurchase
              key={product.id}
              productId={product.id}
              productName={product.name}
              stock={product.stock}
              sizes={product.sizes}
            />

            <p className="text-sm text-muted">{product.description}</p>

            <ProductAccordion
              items={[
                {
                  title: "Details & care",
                  defaultOpen: true,
                  content: (
                    <ul className="flex list-disc flex-col gap-1.5 pl-4">
                      {product.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  ),
                },
                {
                  title: "Shipping & returns",
                  content: (
                    <p>
                      Complimentary express shipping on all orders. Returns are free within 30 days — we&apos;ll
                      collect from your door.
                    </p>
                  ),
                },
                {
                  title: "Client services",
                  content: (
                    <p>
                      Need help with sizing or styling?{" "}
                      <Link href="/contact" className="link text-ink">
                        Contact an advisor
                      </Link>
                      .
                    </p>
                  ),
                },
              ]}
            />
          </div>
        </div>
      </div>

      <section aria-labelledby="related-title" className="container-page section border-t">
        <SectionHeading
          id="related-title"
          eyebrow="Complete the look"
          title="You May Also Like"
          action={{ label: "View all", href: `/collections/${product.categorySlug}` }}
        />
        <ul className="product-grid">
          {related.map((item, index) => (
            // 3-column range (md–xl) shows 3 items so the row stays complete
            <li key={item.id} className={index >= 3 ? "md:max-xl:hidden" : undefined}>
              <ProductCard product={item} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
