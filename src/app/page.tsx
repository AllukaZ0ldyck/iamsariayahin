"use client";

import Link from "next/link";
import { TownJourney } from "@/components/TownJourney";
import { HistoryScrubber } from "@/components/HistoryScrubber";
import { PhotoGallery } from "@/components/PhotoGallery";
import { HomePulse } from "@/components/HomePulse";
import { heritageStops } from "@/data/heritage";
import { catalogIdForStop, visitPaths } from "@/lib/heritageLinks";
import { useLanguage } from "@/lib/i18n";

export default function HomePage() {
  const { t } = useLanguage();
  const featured = heritageStops.filter((s) =>
    ["church", "gala-rodriguez", "enriquez", "villa-sariaya"].includes(s.id),
  );

  const doors = [
    { href: "/heritage", title: t.walk, body: t.walkBody },
    { href: "/culture", title: t.eat, body: t.eatBody },
    { href: "/community", title: t.live, body: t.liveBody },
    { href: "/barangays#map", title: "Barangay map", body: "Tap a barangay on the interactive atlas of all 43 communities." },
    { href: "/history", title: "Town history", body: "Follow the chronology from Castañas to the Art Deco streets." },
    { href: "/explore", title: t.planVisit, body: "Join resorts, heritage stops, food, and transport notes in one visit path." },
  ];

  return (
    <div>
      <TownJourney />

      <section id="pulse" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <HomePulse />
      </section>

      <section id="explore" className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <p className="section-index">{t.startHere}</p>
        <h2 className="mt-2 text-3xl text-ink">Ways into Sariaya</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {doors.map((door) => (
            <Link
              key={door.href}
              href={door.href}
              className="glass-card p-6 transition hover:-translate-y-0.5"
            >
              <p className="text-2xl font-semibold text-ink">{door.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{door.body}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="section-index">Photographs</p>
            <h2 className="mt-2 text-3xl text-ink">{t.galleryTitle}</h2>
          </div>
          <Link href="/discover" className="text-sm font-semibold text-terracotta hover:underline">
            {t.fullGallery} →
          </Link>
        </div>
        <div className="mt-8">
          <PhotoGallery limit={7} featured />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="section-index">Fabric</p>
            <h2 className="mt-2 text-3xl text-ink">Featured heritage stops</h2>
          </div>
          <Link href="/heritage" className="text-sm font-semibold text-terracotta hover:underline">
            Full walking tour →
          </Link>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {featured.map((stop) => {
            const catalogId = catalogIdForStop(stop.id);
            return (
            <Link
              key={stop.id}
              href={catalogId ? `/heritage/${catalogId}` : "/heritage"}
              className="group overflow-hidden rounded-2xl bg-ink"
            >
              {stop.image ? (
                <img
                  src={stop.image.src}
                  alt={stop.image.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                />
              ) : null}
              <div className="bg-white p-4">
                <p className="font-mono-metric text-[10px] text-terracotta">{stop.year}</p>
                <h3 className="mt-1 text-lg text-ink">{stop.shortName}</h3>
                <p className="mt-1 line-clamp-2 text-xs text-muted">{stop.summary}</p>
              </div>
            </Link>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="section-index">Visit</p>
            <h2 className="mt-2 text-3xl text-ink">A path through the town</h2>
          </div>
          <Link href="/explore#itinerary" className="text-sm font-semibold text-terracotta hover:underline">
            Build a day trip →
          </Link>
        </div>
        <ol className="mt-6 divide-y divide-hairline border-y border-hairline">
          {visitPaths.map((path, index) => (
            <li key={path.href + path.label}>
              <Link
                href={path.href}
                className="grid gap-2 py-4 transition hover:text-terracotta sm:grid-cols-[3rem_1fr_auto] sm:items-baseline"
              >
                <span className="font-mono-metric text-xs text-terracotta">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="block font-semibold text-ink">{path.label}</span>
                  <span className="mt-1 block text-sm text-muted">{path.detail}</span>
                </span>
                <span className="text-sm font-semibold text-terracotta">Open →</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="mb-4 flex justify-end">
          <Link href="/history" className="text-sm font-semibold text-terracotta hover:underline">
            Full town chronology →
          </Link>
        </div>
        <HistoryScrubber />
      </section>
    </div>
  );
}
