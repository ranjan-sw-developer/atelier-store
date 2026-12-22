import { getCart } from "@/lib/cart";

/** Number drawn inside the header bag icon. Reads the bag cookie: render inside <Suspense>. */
export async function BagCount() {
  const { count } = await getCart();

  return (
    <>
      <span
        className="absolute inset-x-0 top-[21px] text-center text-[0.5625rem] leading-none font-medium tabular-nums"
        aria-hidden="true"
      >
        {count > 99 ? "99+" : count}
      </span>
      <span className="sr-only">
        , {count} {count === 1 ? "item" : "items"}
      </span>
    </>
  );
}
