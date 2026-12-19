import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/products";
import { stockLabel } from "./stock-status";

export function ProductCard({ product }: { product: Product }) {
  const soldOut = product.stock <= 0;
  const badge = soldOut ? stockLabel(product.stock) : product.badge;

  return (
    <article className="group relative flex flex-col">
      <div className="media-frame aspect-product">
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          sizes="(min-width: 80rem) 25vw, (min-width: 48rem) 33vw, 50vw"
          className={`transition-transform duration-700 ease-atelier group-hover:scale-[1.03] ${soldOut ? "opacity-60" : ""}`}
        />
        {badge ? (
          <span
            className={`absolute top-3 left-3 bg-paper px-2 py-1 text-2xs font-medium tracking-label uppercase ${soldOut ? "text-muted" : ""}`}
          >
            {badge}
          </span>
        ) : null}
      </div>

      <div className="flex flex-col gap-1 pt-4">
        <p className="text-2xs tracking-label text-muted uppercase">{product.category}</p>
        <h3 className="text-sm">
          {/* Stretched link: whole card is clickable */}
          <Link href={`/products/${product.slug}`} className="link-quiet after:absolute after:inset-0">
            {product.name}
          </Link>
        </h3>
        <p className="text-sm tabular-nums">{formatPrice(product.price)}</p>
      </div>
    </article>
  );
}
