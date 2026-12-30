"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

const pages = [
  { href: "/", label: "Town" },
  { href: "/heritage", label: "Heritage" },
  { href: "/history", label: "History" },
  { href: "/barangays", label: "Barangays" },
  { href: "/culture", label: "Culture" },
  { href: "/explore", label: "Explore" },
  { href: "/community", label: "Community" },
  { href: "/legislation", label: "Laws" },
  { href: "/discover", label: "Discover" },
];

const sectionMap: Record<string, { id: string; label: string }[]> = {
  "/": [
    { id: "pulse", label: "Pulse" },
    { id: "explore", label: "Explore" },
  ],
  "/heritage": [
    { id: "map", label: "Map" },
    { id: "passport", label: "Passport" },
    { id: "catalog", label: "Catalog" },
  ],
  "/history": [
    { id: "1599", label: "1599" },
    { id: "1930s", label: "Art Deco" },
    { id: "2026-agawan", label: "Recent" },
  ],
  "/barangays": [
    { id: "map", label: "Map" },
    { id: "compare", label: "Compare" },
    { id: "explorer", label: "Explorer" },
  ],
  "/culture": [
    { id: "countdown", label: "Countdown" },
    { id: "walkthrough", label: "Agawan" },
    { id: "calendar", label: "Calendar" },
  ],
  "/explore": [
    { id: "zones", label: "Zones" },
    { id: "resorts", label: "Resorts" },
    { id: "itinerary", label: "Day trip" },
  ],
  "/community": [
    { id: "hotlines", label: "Emergency" },
    { id: "government", label: "Hall" },
    { id: "officials", label: "Officials" },
    { id: "tourism", label: "Tourism" },
    { id: "services", label: "Health" },
    { id: "fares", label: "Fares" },
    { id: "businesses", label: "Business" },
    { id: "bulletin", label: "Bulletin" },
  ],
  "/legislation": [
    { id: "catalog", label: "Catalog" },
    { id: "audit", label: "Audit" },
    { id: "sessions", label: "Sessions" },
    { id: "sanggunian", label: "SB" },
    { id: "truck-ban", label: "Truck ban" },
  ],
  "/discover": [
    { id: "gallery", label: "Photos" },
    { id: "quiz", label: "Quiz" },
    { id: "census", label: "Census" },
  ],
};

export function PageRail() {
  const pathname = usePathname();
  const [progress, setProgress] = useState(0);
  const sections =
    pathname.startsWith("/barangays/") ||
    pathname.startsWith("/legislation/") ||
    (pathname.startsWith("/heritage/") && pathname !== "/heritage")
      ? []
      : (sectionMap[pathname] ?? []);
  const pageIndex = pages.findIndex((page) =>
    page.href === "/" ? pathname === "/" : pathname.startsWith(page.href),
  );
  const prev = pageIndex > 0 ? pages[pageIndex - 1] : null;
  const next =
    pageIndex >= 0 && pageIndex < pages.length - 1 ? pages[pageIndex + 1] : null;

  useEffect(() => {
    function onScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    }
    const frame = window.requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  const crumbs = useMemo(() => {
    if (pathname.startsWith("/barangays/") && pathname !== "/barangays") {
      return "Barangay profile";
    }
    if (pathname.startsWith("/heritage/") && pathname !== "/heritage") {
      return "Cultural property";
    }
    if (pathname.startsWith("/legislation/") && pathname !== "/legislation") {
      return "Legislative record";
    }
    return pages[pageIndex]?.label ?? "Sariaya";
  }, [pageIndex, pathname]);

  if (pathname === "/") {
    return (
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-1 bg-ink/10">
        <div
          className="h-full bg-terracotta transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>
    );
  }

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-1 bg-ink/10">
        <div
          className="h-full bg-terracotta transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="sticky top-[57px] z-40 border-b border-hairline bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center gap-3 overflow-x-auto px-4 py-2 sm:px-6">
          <span className="shrink-0 font-mono-metric text-[10px] tracking-wide text-muted uppercase">
            {crumbs}
          </span>
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="scene-chip shrink-0"
            >
              {section.label}
            </a>
          ))}
          <span className="ml-auto hidden shrink-0 gap-2 sm:flex">
            {prev ? (
              <Link href={prev.href} className="text-xs font-semibold text-coconut hover:text-ink">
                ← {prev.label}
              </Link>
            ) : null}
            {next ? (
              <Link href={next.href} className="text-xs font-semibold text-terracotta hover:underline">
                {next.label} →
              </Link>
            ) : null}
          </span>
        </div>
      </div>
    </>
  );
}
