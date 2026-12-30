import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/internal/Breadcrumbs";
import { PageIntro } from "@/components/internal/PageIntro";
import { RelatedLinks } from "@/components/internal/RelatedLinks";
import { PhotoGallery } from "@/components/PhotoGallery";
import { SiteImage } from "@/components/SiteImage";
import { notablePeople } from "@/data/civic";
import { galleryPhoto } from "@/data/gallery";
import { heritageStops } from "@/data/heritage";
import { historyEvents } from "@/data/history";
import { getBarangay } from "@/data/barangays";
import { catalogIdForStop } from "@/lib/heritageLinks";
import {
  catalogDisplayName,
  catalogHref,
  getCatalogItem,
} from "@/lib/heritageProfile";

export const metadata: Metadata = {
  title: "History of Sariaya",
  description:
    "A sourced chronology of Sariaya, Quezon—from the Castañas mission coast to the Art Deco town and the present municipal hall.",
  openGraph: {
    title: "History of Sariaya",
    description:
      "Town chronology, heritage houses, and documented turning points in Sariaya, Quezon.",
    images: [{ url: "/images/gallery/church.jpg", alt: "Saint Francis of Assisi Parish Church, Sariaya" }],
  },
};

export default function HistoryPage() {
  return (
    <div className="editorial-page section-shell section-history mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <Breadcrumbs
        items={[
          { href: "/", label: "Town" },
          { label: "History" },
        ]}
      />
      <div className="mt-6">
        <PageIntro
          index="08"
          label="History"
          kicker="Historical exhibition and chronological storytelling"
          title="How Sariaya moved inland"
        >
          <p>
            The town story on this site begins at the Tayabas Bay settlement of
            Castañas, follows the inland move after coastal raids, and reaches
            the present church, Art Deco houses, and civic buildings. One
            chronology holds the sourced events. Photographs below are
            contemporary Commons views of the associated places. They are not
            archival photographs or historical document scans.
          </p>
        </PageIntro>
      </div>

      <nav className="mt-8 flex flex-wrap gap-2" aria-label="Jump to a year">
        {historyEvents.map((event) => (
          <a key={event.id} href={`#${event.id}`} className="scene-chip">
            {event.year}
          </a>
        ))}
      </nav>

      <section className="mt-12">
        <h2 className="text-3xl text-ink">Town chronology</h2>
        <ol className="relative mt-8 space-y-10 border-l border-hairline pl-6">
          {historyEvents.map((event) => {
            const photos = (event.photoIds ?? [])
              .map((id) => galleryPhoto(id))
              .filter((photo): photo is NonNullable<typeof photo> => Boolean(photo));
            return (
              <li key={event.id} id={event.id} className="history-exhibit scroll-mt-28">
                <span className="absolute -left-1.5 mt-1.5 h-3 w-3 rounded-full bg-terracotta" />
                <p className="font-mono-metric text-sm text-terracotta">{event.year}</p>
                <h3 className="mt-1 text-2xl text-ink">{event.title}</h3>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-coconut">
                  {event.body}
                </p>

                {(event.heritageIds?.length ||
                  event.barangaySlugs?.length ||
                  event.extraLinks?.length) ? (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {event.heritageIds?.map((id) => {
                      const item = getCatalogItem(id);
                      if (!item) return null;
                      return (
                        <li key={id}>
                          <Link
                            href={catalogHref(id)}
                            className="inline-block rounded-full bg-card px-3 py-1 text-sm text-ink ring-1 ring-coconut/15 hover:ring-terracotta"
                          >
                            {catalogDisplayName(item.name)}
                          </Link>
                        </li>
                      );
                    })}
                    {event.barangaySlugs?.map((slug) => {
                      const barangay = getBarangay(slug);
                      if (!barangay) return null;
                      return (
                        <li key={slug}>
                          <Link
                            href={`/barangays/${slug}`}
                            className="inline-block rounded-full bg-card px-3 py-1 text-sm text-ink ring-1 ring-coconut/15 hover:ring-terracotta"
                          >
                            {barangay.name}
                          </Link>
                        </li>
                      );
                    })}
                    {event.extraLinks?.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="inline-block rounded-full bg-card px-3 py-1 text-sm text-ink ring-1 ring-coconut/15 hover:ring-terracotta"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-xs text-muted">
                    No specific cultural-property record on this site is tied to
                    this event in the sources used here.
                  </p>
                )}

                {photos.length > 0 ? (
                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    {photos.map((photo) => (
                      <figure key={photo.id} className="overflow-hidden rounded-2xl bg-card">
                        <SiteImage
                          src={photo.src}
                          alt={photo.alt}
                          className="aspect-[4/3] w-full object-cover"
                          sizes="(max-width: 640px) 100vw, 240px"
                        />
                        <figcaption className="px-3 py-2 text-[11px] leading-relaxed text-muted">
                          <span className="photo-kind block">
                            Contemporary photograph of the associated place
                          </span>
                          {photo.caption} · {photo.credit} · {photo.license}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                ) : null}
              </li>
            );
          })}
        </ol>
      </section>

      <section className="mt-16">
        <h2 className="text-3xl text-ink">Heritage houses on the walk</h2>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          These six stops carry the longest notes on the site. Open a profile
          for photographs, visit cautions, and nearby listed properties.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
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
                    className="aspect-[16/9] w-full object-cover"
                  />
                ) : null}
                <div className="p-4">
                  <p className="font-mono-metric text-[10px] text-terracotta">
                    {stop.year}
                  </p>
                  <h3 className="mt-1 text-lg text-ink">{stop.name}</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-muted">{stop.summary}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl text-ink">People named in public sources</h2>
        <p className="mt-2 text-sm text-muted">
          The community page currently lists three sourced names. Longer
          biographies are not invented here.
        </p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          {notablePeople.map((person) => (
            <li key={person.name} className="editorial-panel p-4">
              <p className="font-semibold text-ink">{person.name}</p>
              <p className="mt-2 text-sm text-coconut">{person.note}</p>
            </li>
          ))}
        </ul>
        <Link
          href="/community"
          className="mt-4 inline-block text-sm font-semibold text-terracotta hover:underline"
        >
          Open the community page →
        </Link>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl text-ink">Heritage photographs</h2>
        <p className="mt-2 text-sm text-muted">
          Licensed Commons views of the church, houses, plaza, and ruins. These
          are contemporary photographs of heritage structures and modern
          documentation, not archival plates or historical documents.
        </p>
        <div className="mt-6">
          <PhotoGallery limit={8} featured />
        </div>
      </section>

      <RelatedLinks
        links={[
          { href: "/heritage", label: "Walk the heritage zone", detail: "Heritage" },
          { href: "/barangays/castanas", label: "Castañas chapter", detail: "Barangay" },
          { href: "/barangays/tumbaga-1", label: "Tumbaga 1 and Lumangbayan", detail: "Barangay" },
          { href: "/culture", label: "Agawan and town traditions", detail: "Culture" },
          { href: "/discover", label: "Census and name stories", detail: "Discover" },
          { href: "/explore#itinerary", label: "Plan a heritage day", detail: "Visit" },
        ]}
      />
    </div>
  );
}
