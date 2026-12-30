"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { SiteSearch } from "@/components/SiteSearch";
import { useLanguage } from "@/lib/i18n";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const overHero = pathname === "/";
  const { locale, setLocale, t } = useLanguage();
  const heroSolid = overHero && (scrolled || open);

  useEffect(() => {
    if (!overHero) return;
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overHero]);

  const links = [
    { href: "/", label: t.town },
    { href: "/heritage", label: t.heritage },
    { href: "/history", label: t.history },
    { href: "/barangays", label: t.barangays },
    { href: "/culture", label: t.culture },
    { href: "/explore", label: t.explore },
    { href: "/community", label: t.community },
    { href: "/legislation", label: t.laws },
    { href: "/discover", label: t.discover },
  ];

  return (
    <header
      className={`z-50 ${
        overHero
          ? `fixed inset-x-0 top-0 ${
              heroSolid
                ? "border-b border-hairline bg-white/90 backdrop-blur-xl"
                : ""
            }`
          : "sticky top-0 border-b border-hairline bg-white/80 backdrop-blur-xl"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-terracotta text-sm font-bold text-white">
            S
          </span>
          <span>
            <span className="block text-base leading-none font-semibold text-ink">
              iamSariayahin
            </span>
            <span className="font-mono-metric text-[10px] tracking-wide text-muted">
              SARIAYA · QUEZON
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-0.5 rounded-full border border-white/70 bg-white/70 px-1.5 py-1 backdrop-blur-md xl:flex"
          aria-label="Main"
        >
          {links.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-2 py-1.5 text-[13px] transition ${
                  active
                    ? "bg-ink text-white"
                    : "text-coconut hover:bg-white hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLocale(locale === "en" ? "tl" : "en")}
            className="rounded-full border border-hairline bg-white/80 px-3 py-1.5 text-xs font-semibold text-coconut hover:bg-white"
            aria-label={t.language}
          >
            {locale === "en" ? "TL" : "EN"}
          </button>
          <SiteSearch />
          <span className="hidden sm:inline-flex">
            <Link href="/explore" className="btn-pill btn-pill-primary">
              {t.planVisit}
            </Link>
          </span>
          <button
            type="button"
            className="rounded-full p-2 text-coconut xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            <span className="sr-only">Toggle menu</span>
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="mx-4 mb-3 rounded-2xl border border-hairline bg-white/95 px-3 py-3 xl:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block rounded-xl px-3 py-2 text-sm text-coconut hover:bg-parchment-deep"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/explore"
                className="mt-1 block rounded-xl bg-terracotta px-3 py-2 text-sm font-semibold text-white"
                onClick={() => setOpen(false)}
              >
                {t.planVisit}
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
