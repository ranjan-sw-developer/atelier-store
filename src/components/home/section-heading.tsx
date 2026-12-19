import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";

type Props = {
  eyebrow?: string;
  title: string;
  id?: string;
  action?: { label: string; href: string };
};

export function SectionHeading({ eyebrow, title, id, action }: Props) {
  return (
    <div className="mb-8 flex items-end justify-between gap-6 md:mb-12">
      <div className="flex flex-col gap-3">
        {eyebrow ? <p className="text-label text-muted">{eyebrow}</p> : null}
        <h2 id={id} className="heading-display text-display-sm">
          {title}
        </h2>
      </div>
      {action ? (
        <Link href={action.href} className="link-quiet text-label inline-flex shrink-0 items-center gap-2">
          {action.label}
          <ArrowRightIcon width={14} height={14} />
        </Link>
      ) : null}
    </div>
  );
}
