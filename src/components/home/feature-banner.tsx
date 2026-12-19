import Image from "next/image";
import Link from "next/link";
import { banner } from "@/lib/sample-data";

/** Full-bleed landscape campaign image with overlaid copy. */
export function FeatureBanner() {
  return (
    <section aria-labelledby="banner-title" className="relative isolate">
      <div className="media-frame aspect-[4/5] sm:aspect-landscape lg:aspect-[21/9]">
        <Image src={banner.image.src} alt={banner.image.alt} fill sizes="100vw" className="object-[60%_center]" />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-ink/55 to-transparent md:bg-linear-to-r" />
      <div className="absolute inset-0 flex items-end md:items-center">
        <div className="container-page pb-12 text-paper md:pb-0">
          <div className="flex max-w-md flex-col items-start gap-5">
            <p className="text-label">{banner.eyebrow}</p>
            <h2 id="banner-title" className="heading-display text-display-md">
              {banner.title}
            </h2>
            <Link href={banner.cta.href} className="btn btn-inverse mt-2">
              {banner.cta.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
