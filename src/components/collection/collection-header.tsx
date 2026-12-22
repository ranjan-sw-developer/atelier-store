import Link from "next/link";

type Props = {
  title: string;
  eyebrow?: string;
  description?: string;
};

/** Page header for product listings: breadcrumb, eyebrow, display title, optional intro. */
export function CollectionHeader({ title, eyebrow, description }: Props) {
  return (
    <header className="container-page flex flex-col gap-8 pt-10 pb-10 md:pb-14 lg:pt-14">
      <nav aria-label="Breadcrumb">
        <ol className="flex items-center gap-2 text-2xs tracking-label text-muted uppercase">
          <li>
            <Link href="/" className="link-quiet">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">{title}</li>
        </ol>
      </nav>

      <div className="flex flex-col gap-4">
        {eyebrow ? <p className="text-label text-muted">{eyebrow}</p> : null}
        <h1 className="heading-display text-display-md">{title}</h1>
        {description ? <p className="max-w-prose text-sm text-muted">{description}</p> : null}
      </div>
    </header>
  );
}
