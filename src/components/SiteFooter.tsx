import Link from "next/link";

const citations = [
  { label: "sariaya.gov.ph", href: "https://www.sariaya.gov.ph/" },
  { label: "Wikipedia – Sariaya", href: "https://en.wikipedia.org/wiki/Sariaya" },
  {
    label: "PhilAtlas",
    href: "https://www.philatlas.com/luzon/r04a/quezon/sariaya.html",
  },
  { label: "Wikivoyage", href: "https://en.wikivoyage.org/wiki/Sariaya" },
  {
    label: "Quezon provincial hotlines",
    href: "https://quezon.gov.ph/eservices/",
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-coconut/10 bg-banahaw text-parchment">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="font-serif text-2xl">Project Kastanyas</p>
          <p className="mt-2 max-w-md text-sm text-parchment/85">
            A community &amp; heritage companion for the Municipality of
            Sariaya, Quezon—named for Barangay Castañas, where the town&apos;s
            documented Christian settlement began on Tayabas Bay.
          </p>
          <p className="mt-4 text-xs text-parchment/70">
            Figures current as checked November 2026. Uncertain contacts and
            fares are labeled on each page.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-parchment/70">
            Primary sources
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {citations.map((c) => (
              <li key={c.href}>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-parchment/40 underline-offset-2 hover:decoration-parchment"
                >
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <Link href="/heritage" className="hover:underline">
              Heritage Map
            </Link>
            <Link href="/community" className="hover:underline">
              Emergency Hub
            </Link>
            <Link href="/culture" className="hover:underline">
              Agawan
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
