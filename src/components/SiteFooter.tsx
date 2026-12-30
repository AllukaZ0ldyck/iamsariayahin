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
  { label: "Sariaya PIO on Facebook", href: "https://www.facebook.com/SariayaPIO" },
  { label: "Visit Sariaya on Facebook", href: "https://www.facebook.com/VisitSariaya" },
  { label: "Instagram @visitsariaya", href: "https://www.instagram.com/visitsariaya/" },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-hairline bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="font-mono-metric text-[10px] tracking-[0.2em] text-white/50">
            SARIAYA · QUEZON
          </p>
          <p className="mt-2 text-2xl font-semibold">iamSariayahin</p>
          <p className="mt-2 max-w-md text-sm text-white/80">
            A community and heritage companion for the Municipality of Sariaya,
            Quezon—from Barangay Castañas on Tayabas Bay to the foothills of
            Mount Banahaw.
          </p>
          <p className="mt-4 text-xs text-white/60">
            Figures checked through December 2026, including 2025 election
            results and 2026 LGU, university, and news reports. Uncertain
            contacts and fares are labeled on each page.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold tracking-wider text-white/60 uppercase">
            Primary sources
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {citations.map((c) => (
              <li key={c.href}>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-white/30 underline-offset-2 hover:decoration-white"
                >
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <Link href="/heritage" className="hover:underline">
              Heritage
            </Link>
            <Link href="/history" className="hover:underline">
              History
            </Link>
            <Link href="/barangays" className="hover:underline">
              Barangays
            </Link>
            <Link href="/explore" className="hover:underline">
              Visit
            </Link>
            <Link href="/community" className="hover:underline">
              Community
            </Link>
            <Link href="/legislation" className="hover:underline">
              Legislation
            </Link>
            <Link href="/culture" className="hover:underline">
              Agawan
            </Link>
            <Link href="/discover" className="hover:underline">
              Discover
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
