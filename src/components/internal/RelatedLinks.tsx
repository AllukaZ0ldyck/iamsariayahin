import Link from "next/link";
import type { RelatedLink } from "@/lib/placeGraph";

export function RelatedLinks({
  title = "Continue from here",
  links,
}: {
  title?: string;
  links: RelatedLink[];
}) {
  if (links.length === 0) return null;
  return (
    <section className="mt-10">
      <h2 className="text-2xl text-ink">{title}</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {links.map((link) => (
          <li key={`${link.href}-${link.label}`}>
            <Link
              href={link.href}
              className="glass-card block p-4 transition hover:-translate-y-0.5"
            >
              <p className="font-mono-metric text-[10px] tracking-wide text-terracotta uppercase">
                {link.detail}
              </p>
              <p className="mt-1 font-semibold text-ink">{link.label}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
