import type { Metadata } from "next";
import { HeritageMapLoader } from "@/components/HeritageMapLoader";
import { FadeIn } from "@/components/FadeIn";
import {
  historyTimeline,
  relatedHeritageNotes,
  townProfile,
  walkingRoute,
} from "@/data/heritage";

export const metadata: Metadata = {
  title: "Heritage Walking Tour & Map",
  description:
    "Interactive map of Sariaya’s Poblacion Heritage Zone—church, Art Deco mansions, and Juan Arellano’s municipal hall.",
};

export default function HeritagePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <FadeIn>
        <p className="text-sm font-semibold tracking-[0.18em] text-terracotta uppercase">
          Interactive Heritage Walking Tour
        </p>
        <h1 className="mt-2 font-serif text-4xl text-ink sm:text-5xl">
          Poblacion Heritage Zone
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-coconut">
          {walkingRoute.description} {townProfile.kastanyasNote}
        </p>
      </FadeIn>

      <div className="mt-10">
        <HeritageMapLoader />
      </div>

      <section className="mt-14 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="font-serif text-3xl text-ink">Town timeline</h2>
          <ol className="mt-6 space-y-5">
            {historyTimeline.map((item) => (
              <li key={item.year} className="rounded-2xl border border-coconut/10 bg-card p-4">
                <p className="text-xs font-semibold tracking-wide text-terracotta uppercase">
                  {item.year}
                </p>
                <p className="mt-1 font-semibold text-ink">{item.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.body}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-coconut/10 bg-parchment-deep/50 p-5">
            <h2 className="font-serif text-2xl text-ink">Name origins</h2>
            <ul className="mt-4 space-y-3">
              {townProfile.nameOrigins.map((o) => (
                <li key={o.title}>
                  <p className="font-semibold text-coconut">{o.title}</p>
                  <p className="text-sm text-muted">{o.text}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-coconut/10 bg-card p-5 shadow-sm">
            <h2 className="font-serif text-2xl text-ink">Also in the corridor</h2>
            <p className="mt-2 text-sm text-muted">
              Named for awareness—not presented as open museums.
            </p>
            <ul className="mt-4 space-y-3">
              {relatedHeritageNotes.map((note) => (
                <li key={note.name} className="border-l-2 border-banahaw pl-3">
                  <p className="font-semibold text-ink">{note.name}</p>
                  <p className="text-sm text-muted">{note.note}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-dashed border-coconut/25 bg-card p-5">
            <h2 className="font-serif text-xl text-ink">
              Before / after photo sliders
            </h2>
            <p className="mt-2 text-sm text-muted">
              Vintage comparison pairs appear only when a clearly reusable
              Wikimedia Commons (or similarly licensed) image set is available,
              with photographer credit. Stops without a legal pair show
              architectural trivia instead—never unlicensed archival scans.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
