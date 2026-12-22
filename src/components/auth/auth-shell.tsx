import type { ReactNode } from "react";

/** Narrow centred column shared by the sign-in, sign-up and account pages. */
export function AuthShell({ eyebrow, title, intro, children }: {
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <div className="container-page section">
      <div className="flex flex-col items-center gap-10">
        {/* Heading gets a wider measure than the form so display titles don't wrap awkwardly */}
        <header className="container-prose flex flex-col gap-4 text-center">
          <p className="text-label text-muted">{eyebrow}</p>
          <h1 className="heading-display text-display-md">{title}</h1>
          {intro ? <p className="text-sm text-muted">{intro}</p> : null}
        </header>
        <div className="w-full max-w-sm">{children}</div>
      </div>
    </div>
  );
}

export function AuthFormSkeleton() {
  return (
    <div className="flex flex-col gap-5" aria-hidden="true">
      {[0, 1].map((i) => (
        <div key={i} className="flex flex-col gap-2">
          <div className="h-3 w-16 animate-pulse bg-surface" />
          <div className="h-12 animate-pulse bg-surface" />
        </div>
      ))}
      <div className="mt-2 h-12 animate-pulse bg-surface" />
    </div>
  );
}
