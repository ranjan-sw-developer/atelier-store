/** Placeholder matching CollectionHeader + ProductListing, shown while a collection streams in. */
export function CollectionSkeleton() {
  return (
    <div aria-hidden="true">
      <div className="container-page flex flex-col gap-8 pt-10 pb-10 md:pb-14 lg:pt-14">
        <div className="h-[1em] w-32 bg-surface text-2xs" />
        <div className="flex flex-col gap-4">
          <div className="h-[1.4em] w-24 bg-surface text-xs" />
          <div className="h-[1.08em] w-56 max-w-full bg-surface text-display-md" />
        </div>
      </div>

      <div className="container-page border-t pt-6 pb-section">
        <div className="mb-6 h-[1.4em] w-16 bg-surface text-2xs md:mb-8" />
        <ul className="product-grid">
          {Array.from({ length: 4 }, (_, index) => (
            <li key={index} className="flex flex-col">
              <div className="aspect-product bg-surface" />
              <div className="flex flex-col gap-2 pt-4">
                <div className="h-3 w-16 bg-surface" />
                <div className="h-4 w-3/4 bg-surface" />
                <div className="h-4 w-12 bg-surface" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
