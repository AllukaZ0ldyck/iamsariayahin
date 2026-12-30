import type { Metadata } from "next";
import { HeritageMapLoader } from "@/components/HeritageMapLoader";
import { WalkingTourPassport } from "@/components/WalkingTourPassport";
import { HeritageCatalog } from "@/components/HeritageCatalog";
import { CatalogMapLoader } from "@/components/CatalogMapLoader";
import { WalkLocator } from "@/components/WalkLocator";
import { PhotoGallery } from "@/components/PhotoGallery";
import { FadeIn } from "@/components/FadeIn";
import { SectionIndex } from "@/components/SectionIndex";
import {
  heritageStops,
  relatedHeritageNotes,
  townProfile,
  walkingRoute,
} from "@/data/heritage";
import { townFacts } from "@/data/civic";
import { InteractiveNotes } from "@/components/InteractiveNotes";
import { RelatedLinks } from "@/components/internal/RelatedLinks";
import Link from "next/link";
import { catalogIdForStop } from "@/lib/heritageLinks";
import { SiteImage } from "@/components/SiteImage";

export const metadata: Metadata = {
  title: "Heritage Walking Tour & Map",
  description:
    "Interactive map of Sariaya’s Poblacion Heritage Zone—church, Art Deco mansions, and Juan Arellano’s municipal hall.",
};

export default function HeritagePage() {
  return (
    <div className="editorial-page section-shell section-heritage mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <FadeIn>
        <div className="section-masthead">
        <SectionIndex index="01" label="Heritage" />
        <p className="mt-2 font-mono-metric text-[11px] tracking-[0.14em] text-muted uppercase">
          Digital museum and architectural archive
        </p>
        <h1 className="mt-2 font-serif text-4xl text-ink sm:text-5xl">
          Poblacion Heritage Zone
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-coconut">
          {walkingRoute.description} {townProfile.siteNote}
        </p>
        <p className="mt-3 font-mono-metric text-xs text-muted">
          13.9636°N, 121.5235°E · CHURCH DATUM
        </p>
        <p className="mt-3 max-w-3xl text-sm text-muted">{townFacts.unescoNote}</p>
        <p className="mt-4 flex flex-wrap gap-3 text-sm">
          <Link href="/history" className="font-semibold text-terracotta hover:underline">
            Town chronology
          </Link>
          <Link href="/barangays" className="font-semibold text-terracotta hover:underline">
            Barangay atlas
          </Link>
          <Link href="/explore#itinerary" className="font-semibold text-terracotta hover:underline">
            Heritage day trip
          </Link>
        </p>
        </div>
      </FadeIn>

      <div id="map" className="mt-10">
        <HeritageMapLoader />
      </div>

      <div id="passport" className="mt-10 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <WalkingTourPassport />
        <WalkLocator />
      </div>

      <section className="mt-14">
        <SectionIndex index="02" label="Photographs" />
        <h2 className="mt-2 font-serif text-3xl text-ink">Heritage views</h2>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Contemporary photographs of heritage structures. Each file keeps its
          photographer, license, and Commons link. No archival plate is on file
          for these views.
        </p>
        <div className="mt-6">
          <PhotoGallery limit={8} featured />
        </div>
      </section>

      <section className="mt-14">
        <SectionIndex index="03" label="Profiles" />
        <h2 className="mt-2 text-3xl text-ink">Walking-tour house profiles</h2>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Open a stop for photographs, visit notes, nearby listed properties, and
          the barangay association when the sources support one.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {heritageStops.map((stop) => {
            const catalogId = catalogIdForStop(stop.id);
            return (
              <Link
                key={stop.id}
                href={catalogId ? `/heritage/${catalogId}` : "/heritage"}
                className="overflow-hidden rounded-2xl bg-card ring-1 ring-coconut/10 transition hover:ring-terracotta/40"
              >
                {stop.image ? (
                  <SiteImage
                    src={stop.image.src}
                    alt={stop.image.alt}
                    className="aspect-[16/10] w-full object-cover"
                  />
                ) : null}
                <div className="p-4">
                  <p className="font-mono-metric text-[10px] text-terracotta">{stop.year}</p>
                  <h3 className="mt-1 text-lg text-ink">{stop.shortName}</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-muted">{stop.summary}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section id="catalog" className="mt-14">
        <SectionIndex index="04" label="Catalog" />
        <h2 className="mt-2 font-serif text-3xl text-ink">
          Cultural properties
        </h2>
        <div className="mt-6">
          <CatalogMapLoader />
        </div>
        <div className="mt-8">
          <HeritageCatalog />
        </div>
      </section>

      <section className="mt-14 grid gap-8 lg:grid-cols-2">
        <div className="editorial-panel p-5">
          <SectionIndex index="05" label="Corridor" />
          <h2 className="mt-2 font-serif text-2xl text-ink">
            Also in the corridor
          </h2>
          <p className="mt-2 text-sm text-muted">
            Named for awareness—not presented as open museums.
          </p>
          <div className="mt-4">
            <InteractiveNotes
              items={relatedHeritageNotes.map((note) => ({
                id: note.name,
                title: note.name,
                body: note.catalogId
                  ? `${note.note} Open the cultural-property profile for this record.`
                  : note.note,
              }))}
            />
            <ul className="mt-4 flex flex-wrap gap-2">
              {relatedHeritageNotes
                .filter((note) => note.catalogId)
                .map((note) => (
                  <li key={note.catalogId}>
                    <Link
                      href={`/heritage/${note.catalogId}`}
                      className="inline-block rounded-full bg-card px-3 py-1 text-sm text-ink ring-1 ring-coconut/15 hover:ring-terracotta"
                    >
                      {note.name}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </div>

        <div className="editorial-panel border-dashed p-5">
          <SectionIndex index="06" label="Media" />
          <h2 className="mt-2 font-serif text-2xl text-ink">
            Images & attribution
          </h2>
          <p className="mt-2 text-sm text-muted">
            Walking-tour stops use freely licensed Wikimedia Commons
            photographs, including a labeled exterior of Don Catalino Rodriguez
            House. Every gallery image keeps its photographer, license, and
            Commons link.
          </p>
        </div>
      </section>

      <RelatedLinks
        links={[
          { href: "/history", label: "Town chronology", detail: "History" },
          { href: "/barangays", label: "Barangay profiles", detail: "Communities" },
          { href: "/culture", label: "Agawan and food", detail: "Culture" },
          { href: "/explore#itinerary", label: "Heritage and food itinerary", detail: "Visit" },
        ]}
      />
    </div>
  );
}
