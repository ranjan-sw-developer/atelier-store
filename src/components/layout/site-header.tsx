import Link from "next/link";
import { BagIcon, SearchIcon, UserIcon } from "@/components/icons";
import { navigation } from "@/lib/sample-data";
import { MobileMenu } from "./mobile-menu";

/**
 * Sticky header. Total height = --header-height (h-header):
 * mobile: single 3.5rem row · lg+: 4.5rem brand row + 2.75rem nav row.
 */
export function SiteHeader() {
  return (
    <>
      <div className="flex h-(--announcement-height) items-center justify-center truncate bg-ink px-gutter text-2xs font-medium tracking-label text-paper uppercase">
        Complimentary shipping &amp; returns
      </div>

      <header className="sticky top-0 z-40 border-b bg-paper">
        <div className="container-page grid h-14 grid-cols-[1fr_auto_1fr] items-center lg:h-18">
          <div className="flex items-center">
            <MobileMenu items={navigation} />
          </div>

          <Link
            href="/"
            aria-label="Atelier — home"
            className="heading-display text-[1.625rem] leading-none tracking-[0.28em] uppercase lg:text-[2.125rem]"
          >
            Atelier
          </Link>

          <div className="-mr-2 flex items-center justify-end">
            <Link href="/search" aria-label="Search" className="inline-flex size-11 items-center justify-center">
              <SearchIcon />
            </Link>
            <Link
              href="/account"
              aria-label="Account"
              className="hidden size-11 items-center justify-center sm:inline-flex"
            >
              <UserIcon />
            </Link>
            <Link
              href="/bag"
              aria-label="Shopping bag, 0 items"
              className="relative inline-flex size-11 items-center justify-center"
            >
              <BagIcon />
              <span
                className="absolute inset-x-0 top-[21px] text-center text-[0.5625rem] leading-none font-medium tabular-nums"
                aria-hidden="true"
              >
                0
              </span>
            </Link>
          </div>
        </div>

        <nav aria-label="Primary" className="hidden h-11 lg:block">
          <ul className="flex h-full items-center justify-center gap-9">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-quiet text-label">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  );
}
