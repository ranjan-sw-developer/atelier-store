import { ProductCard } from "@/components/product/product-card";
import { getNewArrivals } from "@/lib/products";
import { SectionHeading } from "./section-heading";

export async function NewArrivals() {
  const newArrivals = await getNewArrivals();

  return (
    <section aria-labelledby="new-arrivals-title" className="container-page section border-t">
      <SectionHeading
        id="new-arrivals-title"
        eyebrow="Just in"
        title="New Arrivals"
        action={{ label: "View all", href: "/collections/new-in" }}
      />
      <ul className="product-grid">
        {newArrivals.map((product, index) => (
          // 3-column range (md–xl) shows 6 items so rows stay complete
          <li key={product.id} className={index >= 6 ? "md:max-xl:hidden" : undefined}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
