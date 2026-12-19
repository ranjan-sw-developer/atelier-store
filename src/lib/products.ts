/** Catalog queries: the storefront's only source of product data. */
import { desc, eq, ne } from "drizzle-orm";
import { cacheLife } from "next/cache";
import { db } from "@/db";
import { categories, products } from "@/db/schema";

const productColumns = {
  id: products.id,
  slug: products.slug,
  name: products.name,
  category: categories.name,
  categorySlug: categories.slug,
  price: products.price,
  stock: products.stock,
  color: products.color,
  image: { src: products.imageSrc, alt: products.imageAlt },
  gallery: products.gallery,
  description: products.description,
  details: products.details,
  sizes: products.sizes,
  badge: products.badge,
};

const selectProducts = () =>
  db.select(productColumns).from(products).innerJoin(categories, eq(products.categoryId, categories.id));

export type Product = Awaited<ReturnType<typeof selectProducts>>[number];

const newestFirst = [desc(products.createdAt), desc(products.id)];

export async function getNewArrivals(limit = 8): Promise<Product[]> {
  "use cache";
  cacheLife("minutes");
  return selectProducts()
    .orderBy(...newestFirst)
    .limit(limit);
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  "use cache";
  cacheLife("minutes");
  const [product] = await selectProducts().where(eq(products.slug, slug)).limit(1);
  return product;
}

/** Same category first, then the rest of the catalog. */
export async function getRelatedProducts(
  productId: number,
  categorySlug: string,
  limit = 4,
): Promise<Product[]> {
  "use cache";
  cacheLife("minutes");
  return selectProducts()
    .where(ne(products.id, productId))
    .orderBy(desc(eq(categories.slug, categorySlug)), ...newestFirst)
    .limit(limit);
}

export async function getProductSlugs(): Promise<string[]> {
  const rows = await db.select({ slug: products.slug }).from(products);
  return rows.map((row) => row.slug);
}
