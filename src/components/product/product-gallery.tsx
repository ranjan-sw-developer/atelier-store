import Image from "next/image";
import type { Image as ProductImage } from "@/lib/sample-data";

/**
 * Mobile/tablet: edge-to-edge swipeable strip (CSS scroll-snap, next slide peeks in).
 * Desktop: lead image full width, remaining images in a two-up grid.
 */
export function ProductGallery({ images, name }: { images: ProductImage[]; name: string }) {
  const [lead, ...rest] = images;

  return (
    <>
      {/* < lg */}
      <div
        role="region"
        aria-label={`${name} images`}
        tabIndex={0}
        className="flex snap-x snap-mandatory gap-1 overflow-x-auto [scrollbar-width:none] lg:hidden [&::-webkit-scrollbar]:hidden"
      >
        {images.map((image, index) => (
          <div key={image.src} className="media-frame aspect-product w-[88%] shrink-0 snap-start sm:w-[60%]">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority={index === 0}
              sizes="(min-width: 40rem) 60vw, 88vw"
            />
          </div>
        ))}
      </div>

      {/* lg+ */}
      <div className="hidden gap-1 lg:grid lg:grid-cols-2">
        <div className="media-frame aspect-product col-span-2">
          <Image src={lead.src} alt={lead.alt} fill priority sizes="58vw" />
        </div>
        {rest.map((image) => (
          <div key={image.src} className="media-frame aspect-product">
            <Image src={image.src} alt={image.alt} fill sizes="29vw" />
          </div>
        ))}
      </div>
    </>
  );
}
