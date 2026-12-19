import Link from "next/link";
import { footerLinks } from "@/lib/sample-data";
import { NewsletterForm } from "./newsletter-form";

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="container-page grid gap-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div className="flex flex-col gap-5 lg:col-span-5">
          <h2 className="text-label">Newsletter</h2>
          <p className="max-w-sm text-sm text-muted">
            New collections, stories from the atelier and private events — a few times a season.
          </p>
          <div className="max-w-md">
            <NewsletterForm />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
          {footerLinks.map((group) => (
            <div key={group.title} className="flex flex-col gap-4">
              <h2 className="text-label">{group.title}</h2>
              <ul className="flex flex-col gap-2.5">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="link-quiet text-sm text-muted hover:text-ink">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t">
        <div className="container-page flex flex-col items-center gap-3 py-8 sm:flex-row sm:justify-between">
          <span className="heading-display text-xl tracking-[0.28em] uppercase">Atelier</span>
          <p className="text-2xs tracking-label text-muted uppercase">© Atelier Store. Sample content.</p>
        </div>
      </div>
    </footer>
  );
}
