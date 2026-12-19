"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CloseIcon, MenuIcon } from "@/components/icons";

type NavItem = { label: string; href: string };

export function MobileMenu({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    const trigger = triggerRef.current;
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      trigger?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="-ml-2 inline-flex size-11 items-center justify-center lg:hidden"
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(true)}
      >
        <MenuIcon />
      </button>

      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`fixed inset-0 z-50 lg:hidden ${open ? "visible" : "invisible"}`}
      >
        <div
          className={`absolute inset-0 bg-ink/40 transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
          onClick={() => setOpen(false)}
        />
        <nav
          className={`absolute inset-y-0 left-0 flex w-full max-w-sm flex-col bg-paper transition-transform duration-300 ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex h-header items-center justify-between border-b px-gutter">
            <span className="text-label">Menu</span>
            <button
              ref={closeRef}
              type="button"
              className="-mr-2 inline-flex size-11 items-center justify-center"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              <CloseIcon />
            </button>
          </div>
          <ul className="flex flex-col px-gutter py-6">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="heading-display block py-3 text-display-sm"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-col gap-3 border-t px-gutter py-6">
            <Link href="/account" className="link-quiet text-label w-fit" onClick={() => setOpen(false)}>
              Sign in
            </Link>
            <Link href="/contact" className="link-quiet text-label w-fit" onClick={() => setOpen(false)}>
              Contact us
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}
