import type { Metadata } from "next";
import { FadeIn } from "@/components/FadeIn";
import { ResortDirectory } from "@/components/ResortDirectory";
import { ItineraryBuilder } from "@/components/ItineraryBuilder";
import { TourismZones } from "@/components/TourismZones";
import { transportNotes } from "@/data/civic";
import {
  banahawOverview,
  beachIntro,
  ecoGuidelines,
} from "@/data/tourism";
import { Leaf, ShieldAlert } from "lucide-react";
import { InteractiveNotes } from "@/components/InteractiveNotes";
import { RelatedLinks } from "@/components/internal/RelatedLinks";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Eco-Tourism & Beach Resorts",
  description:
    "Filterable Tayabas Bay resort directory, Mount Banahaw eco-guidelines, and a Sariaya day-trip itinerary generator.",
};

export default function ExplorePage() {
  return (
    <div className="editorial-page section-shell section-explore mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <FadeIn>
        <div className="section-masthead">
        <p className="text-sm font-semibold tracking-[0.18em] text-terracotta uppercase">
          Tourism and travel guide
        </p>
        <h1 className="mt-2 font-serif text-4xl text-ink sm:text-5xl">
          Beaches, Banahaw &amp; day-trips
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-coconut">
          {beachIntro.body}
        </p>
        <p className="mt-4 flex flex-wrap gap-3 text-sm">
          <Link href="/heritage" className="font-semibold text-terracotta hover:underline">
            Heritage walk
          </Link>
          <Link href="/culture" className="font-semibold text-terracotta hover:underline">
            Food and festivals
          </Link>
          <Link href="/community#fares" className="font-semibold text-terracotta hover:underline">
            Fares
          </Link>
        </p>
        </div>
      </FadeIn>

      <section id="zones" className="mt-12">
        <h2 className="font-serif text-3xl text-ink">Three tourism landscapes</h2>
        <p className="mt-2 text-sm text-muted">
          Local tourism language groups Sariaya as Kapatagan, Karagatan, and
          Kabundukan—plains, sea, and mountain.
        </p>
        <div className="mt-6">
          <TourismZones />
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-3xl text-ink">Getting in and around</h2>
        <div className="mt-4">
          <InteractiveNotes
            items={transportNotes.map((note, index) => ({
              id: `transport-${index}`,
              title: note.title,
              body: note.body,
            }))}
          />
        </div>
      </section>

      <section id="resorts" className="mt-12">
        <h2 className="font-serif text-3xl text-ink">Resort directory</h2>
        <p className="mt-2 text-sm text-muted">
          Contact numbers from public listings—confirm rates and availability
          directly. Nightly rates are not scraped onto this site.
        </p>
        <div className="mt-6">
          <ResortDirectory />
        </div>
        <p className="mt-4 text-xs text-muted">
          Resort cards stay typographic unless a licensed photograph names that
          property. The Tayabas Bay shoreline picture is not reused as a stand-in
          for each listing.
        </p>
      </section>

      <section className="mt-16 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div className="flex items-center gap-2 text-banahaw">
            <Leaf className="h-5 w-5" aria-hidden />
            <h2 className="font-serif text-3xl text-ink">
              {banahawOverview.title}
            </h2>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-coconut">
            {banahawOverview.body}
          </p>
          <p className="mt-3 rounded-xl border border-banahaw/20 bg-banahaw/5 px-4 py-3 text-sm text-banahaw">
            {banahawOverview.lucbanNote}
          </p>
          <ul className="mt-6 space-y-4">
            {ecoGuidelines.map((g) => (
              <li
                key={g.id}
                className="rounded-2xl border border-coconut/10 bg-card p-4 shadow-sm"
              >
                <div className="flex items-start gap-2">
                  <ShieldAlert
                    className="mt-0.5 h-4 w-4 shrink-0 text-terracotta"
                    aria-hidden
                  />
                  <div>
                    <p className="font-semibold text-ink">{g.title}</p>
                    <p className="mt-1 text-sm text-muted">{g.body}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <aside className="rounded-2xl border border-coconut/10 bg-parchment-deep/50 p-5 h-fit">
          <h3 className="font-serif text-xl text-ink">Sources</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {banahawOverview.sources.map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-terracotta hover:underline"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-muted">
            This page deliberately omits turn-by-turn Banahaw summit guides and
            GPS tracks.
          </p>
        </aside>
      </section>

      <section id="itinerary" className="mt-16">
        <h2 className="font-serif text-3xl text-ink">
          Build your Sariaya day-trip
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Pick a vibe to generate a timed itinerary. Pilgrimage plans stay
          respectful and do not script ritual.
        </p>
        <div className="mt-6">
          <ItineraryBuilder />
        </div>
      </section>

      <RelatedLinks
        title="Connect the visit"
        links={[
          { href: "/heritage", label: "Heritage walking tour", detail: "Poblacion" },
          { href: "/culture", label: "Agawan and delicacies", detail: "Culture" },
          { href: "/history", label: "Town chronology", detail: "History" },
          { href: "/barangays", label: "Coastal and upland barangays", detail: "Atlas" },
          { href: "/community#fares", label: "Jeepney and tricycle fares", detail: "Transport" },
          { href: "/community", label: "Tourism office contacts", detail: "Community" },
        ]}
      />
    </div>
  );
}
