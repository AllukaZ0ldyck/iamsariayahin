import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description:
    "This address is not on iamSariayahin. Use search or start from heritage, barangays, history, culture, or visit planning.",
};

const destinations = [
  { href: "/", label: "Town journey" },
  { href: "/heritage", label: "Heritage walk" },
  { href: "/barangays", label: "Barangay atlas" },
  { href: "/history", label: "Town history" },
  { href: "/culture", label: "Agawan and food" },
  { href: "/explore", label: "Plan a visit" },
  { href: "/community", label: "Community desk" },
];

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <p className="section-index">Missing page</p>
      <h1 className="mt-2 text-4xl text-ink">This address is not on the site</h1>
      <p className="mt-4 text-base leading-relaxed text-coconut">
        The link may be outdated, or the record may live under another name.
        Use search, or start from one of the main rooms of the site.
      </p>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {destinations.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="glass-card block p-4 font-semibold text-ink transition hover:-translate-y-0.5"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
