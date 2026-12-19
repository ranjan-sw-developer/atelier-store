import Image from "next/image";
import Link from "next/link";
import { collections } from "@/lib/sample-data";
import { SectionHeading } from "./section-heading";

export function CollectionTiles() {
  return (
    <section aria-labelledby="collections-title" className="container-page section">
      <SectionHeading id="collections-title" eyebrow="Explore" title="Shop by Category" />
      <ul className="grid grid-cols-2 gap-x-2 gap-y-8 md:gap-x-4 lg:grid-cols-4">
        {collections.map((collection) => (
          <li key={collection.slug}>
            <Link href={`/collections/${collection.slug}`} className="group flex flex-col">
              <div className="media-frame aspect-portrait">
                <Image
                  src={collection.image.src}
                  alt={collection.image.alt}
                  fill
                  sizes="(min-width: 64rem) 25vw, 50vw"
                  className="transition-transform duration-700 ease-atelier group-hover:scale-[1.03]"
                />
              </div>
              <span className="text-label mt-4 underline decoration-transparent underline-offset-[0.3em] transition-colors group-hover:decoration-current">
                {collection.title}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
