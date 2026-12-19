import Image from "next/image";
import Link from "next/link";
import { editorial } from "@/lib/sample-data";

/** Image + copy, stacked on mobile, side by side from md. */
export function EditorialSplit() {
  return (
    <section aria-labelledby="editorial-title" className="grid bg-surface md:grid-cols-2">
      <div className="media-frame aspect-portrait md:aspect-auto md:min-h-[42rem]">
        <Image src={editorial.image.src} alt={editorial.image.alt} fill sizes="(min-width: 48rem) 50vw, 100vw" />
      </div>
      <div className="flex items-center px-gutter py-16 md:py-section">
        <div className="mx-auto flex max-w-md flex-col items-start gap-6">
          <p className="text-label text-muted">{editorial.eyebrow}</p>
          <h2 id="editorial-title" className="heading-display text-display-md">
            {editorial.title}
          </h2>
          <p className="text-muted">{editorial.body}</p>
          <Link href={editorial.cta.href} className="btn btn-secondary mt-2">
            {editorial.cta.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
