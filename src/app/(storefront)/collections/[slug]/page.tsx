import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CollectionHeader } from "@/components/collection/collection-header";
import { CollectionSkeleton } from "@/components/collection/collection-skeleton";
import { ProductListing } from "@/components/collection/product-listing";
import { getCategoryBySlug, getCategorySlugs, getProductsByCategory } from "@/lib/products";

type Params = PageProps<"/collections/[slug]">["params"];

export async function generateStaticParams() {
  return (await getCategorySlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return {};
  return {
    title: `${category.name} — Atelier Store`,
    description: `Shop ${category.name.toLowerCase()} from the atelier, newest first.`,
  };
}

// params is read inside Suspense so navigations to any collection share one prefetched shell
export default function CollectionPage({ params }: PageProps<"/collections/[slug]">) {
  return (
    <Suspense fallback={<CollectionSkeleton />}>
      <Collection params={params} />
    </Suspense>
  );
}

async function Collection({ params }: { params: Params }) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  const products = await getProductsByCategory(category.slug);

  return (
    <>
      <CollectionHeader eyebrow="Collection" title={category.name} />
      <ProductListing
        products={products}
        emptyMessage={`New ${category.name.toLowerCase()} pieces are on their way. Check back soon.`}
      />
    </>
  );
}
