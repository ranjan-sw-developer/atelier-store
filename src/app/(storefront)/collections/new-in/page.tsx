import type { Metadata } from "next";
import { CollectionHeader } from "@/components/collection/collection-header";
import { ProductListing } from "@/components/collection/product-listing";
import { getNewArrivals } from "@/lib/products";

const description = "The latest pieces from the atelier, newest first.";

export const metadata: Metadata = {
  title: "New Arrivals — Atelier Store",
  description,
};

export default async function NewArrivalsPage() {
  const products = await getNewArrivals(24);

  return (
    <>
      <CollectionHeader eyebrow="Just in" title="New Arrivals" description={description} />
      <ProductListing products={products} />
    </>
  );
}
