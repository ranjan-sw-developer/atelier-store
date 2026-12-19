import Image from "next/image";
import Link from "next/link";
import { hero } from "@/lib/sample-data";

/** Full-bleed editorial diptych: one image on mobile, two side by side from md. */
export function Hero() {
  const [first, second] = hero.images;

  return (
    <section aria-labelledby="hero-title" className="hero grid md:grid-cols-2">
      <div className="relative">
        <Image
          src={first.src}
          alt={first.alt}
          fill
          priority
          sizes="(min-width: 48rem) 50vw, 100vw"
          className="object-cover object-[50%_30%]"
        />
      </div>
      <div className="relative hidden md:block">
        <Image
          src={second.src}
          alt={second.alt}
          fill
          priority
          sizes="50vw"
          className="object-cover object-[50%_35%]"
        />
      </div>

      {/* Scrim for legible text */}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-ink/60 via-ink/10 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-5 px-gutter pb-12 text-center text-paper md:pb-16">
        <p className="text-label">{hero.eyebrow}</p>
        <h1 id="hero-title" className="heading-display text-display-lg">
          {hero.title}
        </h1>
        <p className="max-w-md text-base text-paper/90">{hero.description}</p>
        <div className="mt-2 flex w-full flex-col items-center gap-4 sm:w-auto sm:flex-row sm:gap-6">
          <Link href={hero.primaryCta.href} className="btn btn-inverse w-full sm:w-auto">
            {hero.primaryCta.label}
          </Link>
          <Link href={hero.secondaryCta.href} className="link text-label">
            {hero.secondaryCta.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
