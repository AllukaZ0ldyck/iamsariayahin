import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/internal/Breadcrumbs";
import { ContentGap } from "@/components/internal/ContentGap";
import { RelatedLinks } from "@/components/internal/RelatedLinks";
import { SiteImage } from "@/components/SiteImage";
import { catalogIdentity } from "@/lib/catalogIdentity";
import {
  allCatalogIds,
  catalogHref,
  catalogDisplayName,
  getHeritageProfile,
  withIndefiniteArticle,
} from "@/lib/heritageProfile";
import { historyEventsForCatalog } from "@/lib/historyLinks";
import type { RelatedLink } from "@/lib/placeGraph";
import { visitLinksForHeritage } from "@/lib/visitLinks";
import { documentaryLabel } from "@/lib/photoDocumentary";

type Props = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return allCatalogIds().map((id) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const profile = getHeritageProfile(id);
  if (!profile) return { title: "Cultural property" };
  const description =
    profile.plainDescription ||
    `${profile.displayName} is ${withIndefiniteArticle(profile.kindLabel)} on the Sariaya cultural-property list.`;
  return {
    title: profile.displayName,
    description: description.slice(0, 180),
    openGraph: {
      title: profile.displayName,
      description: description.slice(0, 180),
      images: profile.photos[0]
        ? [{ url: profile.photos[0].src, alt: profile.photos[0].alt }]
        : undefined,
    },
  };
}

export default async function HeritagePropertyPage({ params }: Props) {
  const { id } = await params;
  const profile = getHeritageProfile(id);
  if (!profile) notFound();

  const { item, walkStop, photos, barangay } = profile;
  const identity = catalogIdentity(item);
  const history = historyEventsForCatalog(item.id);
  const visitLinks = visitLinksForHeritage(profile);
  const related: RelatedLink[] = [
    { href: "/heritage#catalog", label: "Cultural-property catalog", detail: "Heritage" },
    { href: "/heritage", label: "Poblacion walking tour", detail: "Walk" },
    { href: "/history", label: "Town chronology", detail: "History" },
    { href: "/explore#itinerary", label: "Heritage and food day trip", detail: "Visit" },
  ];
  if (barangay) {
    related.unshift({
      href: `/barangays/${barangay.barangay.slug}`,
      label: barangay.barangay.name,
      detail: "Barangay",
    });
  }
  if (walkStop) {
    related.unshift({
      href: "/heritage#passport",
      label: `${walkStop.shortName} on the walking passport`,
      detail: "Walking stop",
    });
  }

  return (
    <div className="editorial-page section-shell section-heritage mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <Breadcrumbs
        items={[
          { href: "/", label: "Town" },
          { href: "/heritage", label: "Heritage" },
          { href: "/heritage#catalog", label: "Catalog" },
          { label: profile.displayName },
        ]}
      />

      <p className="mt-6 font-mono-metric text-[10px] tracking-wide text-terracotta uppercase">
        Catalog {identity.number} · {profile.kindLabel}
        {walkStop?.year ? ` · ${walkStop.year}` : identity.year ? ` · ${identity.year}` : ""}
        {walkStop?.nationalHeritage ? " · Heritage House marker" : ""}
      </p>
      <h1 className="mt-2 text-4xl text-ink sm:text-5xl">{profile.displayName}</h1>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-coconut">
        {walkStop?.summary ||
          profile.plainDescription ||
          `${profile.displayName} is listed as ${withIndefiniteArticle(profile.kindLabel)} at ${item.address || "an unpublished address"}.`}
      </p>
      {item.address ? (
        <p className="mt-3 text-sm text-muted">{item.address}</p>
      ) : null}

      {photos[0] ? (
        <figure className="editorial-panel mt-8 overflow-hidden">
          <SiteImage
            src={photos[0].src}
            alt={photos[0].alt}
            className="aspect-[16/9] w-full object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 960px"
          />
          <figcaption className="px-4 py-3 text-xs text-muted">
            <span className="photo-kind mb-1 block">
              {documentaryLabel(photos[0])}
            </span>
            {photos[0].caption} · {photos[0].credit} · {photos[0].license}
          </figcaption>
        </figure>
      ) : (
        <div className={`archive-plate archive-plate-hero mt-8 ${identity.tone}`}>
          <p className="archive-number">{identity.number}</p>
          <p className="archive-street">{identity.street ?? "Street unpublished"}</p>
          <p className="archive-year">
            {identity.year ?? "Year unpublished on the source list"}
          </p>
          <p className="mt-4 max-w-xl text-sm text-coconut">
            No freely licensed photograph of this property is on the site yet.
            The archive plate uses only the published catalog number, street,
            and date note.
          </p>
        </div>
      )}

      {photos.length > 1 ? (
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {photos.slice(1).map((photo) => (
            <figure key={photo.id} className="overflow-hidden rounded-2xl bg-card">
              <SiteImage
                src={photo.src}
                alt={photo.alt}
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="px-3 py-2 text-[11px] text-muted">
                <span className="photo-kind mb-1 block">
                  {documentaryLabel(photo)}
                </span>
                {photo.caption} · {photo.credit} · {photo.license}
              </figcaption>
            </figure>
          ))}
        </div>
      ) : null}

      <section className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <h2 className="text-2xl text-ink">Historical background</h2>
          <p className="mt-3 text-sm leading-relaxed text-coconut">
            {walkStop?.summary ||
              profile.plainDescription ||
              "The public cultural-property list names this property without a longer historical note."}
          </p>
          {walkStop &&
          profile.plainDescription &&
          profile.plainDescription !== walkStop.summary ? (
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Cultural-property list note: {profile.plainDescription}
            </p>
          ) : null}
          {walkStop ? (
            <ul className="mt-4 space-y-2">
              {walkStop.trivia.map((line) => (
                <li
                  key={line}
                  className="border-l-2 border-banahaw pl-3 text-sm text-ink/90"
                >
                  {line}
                </li>
              ))}
            </ul>
          ) : null}
          {walkStop?.architect ? (
            <p className="mt-4 text-sm text-coconut">
              Architect named on the walking-tour notes: {walkStop.architect.replace(/\.$/, "").trim()}.
            </p>
          ) : null}
        </div>
        <aside className="editorial-panel h-fit p-5">
          <h2 className="text-xl text-ink">Place and visit</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div>
              <dt className="text-xs text-muted uppercase">Address</dt>
              <dd className="text-coconut">{item.address || "Not published"}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted uppercase">Map point</dt>
              <dd className="font-mono-metric text-coconut">
                {item.lat != null && item.lng != null
                  ? `${item.lat.toFixed(5)}, ${item.lng.toFixed(5)}`
                  : "No reliable point on the source list"}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted uppercase">Barangay</dt>
              <dd className="text-coconut">
                {barangay ? (
                  <>
                    <Link
                      href={`/barangays/${barangay.barangay.slug}`}
                      className="font-semibold text-terracotta hover:underline"
                    >
                      {barangay.barangay.name}
                    </Link>
                    <span className="mt-1 block text-xs text-muted">
                      {barangay.reason}
                    </span>
                  </>
                ) : (
                  "Not named on the source list"
                )}
              </dd>
            </div>
          </dl>
          {item.lat != null && item.lng != null ? (
            <a
              href={`https://www.openstreetmap.org/?mlat=${item.lat}&mlon=${item.lng}#map=18/${item.lat}/${item.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm font-semibold text-terracotta hover:underline"
            >
              Open on OpenStreetMap
            </a>
          ) : null}
          {walkStop?.visitNote ? (
            <p className="mt-4 rounded-xl bg-parchment-deep px-3 py-2 text-xs text-muted">
              {walkStop.visitNote}
            </p>
          ) : (
            <p className="mt-4 text-xs text-muted">
              Many of these houses remain private. Street viewing is the usual
              visit unless an owner has published access.
            </p>
          )}
        </aside>
      </section>

      {history.length > 0 ? (
        <section className="mt-10">
          <h2 className="text-2xl text-ink">In the town chronology</h2>
          <ul className="mt-4 space-y-3">
            {history.map((event) => (
              <li key={event.id} className="border-l-2 border-terracotta pl-3">
                <Link
                  href={`/history#${event.id}`}
                  className="text-sm font-semibold text-ink hover:text-terracotta"
                >
                  {event.year} · {event.title}
                </Link>
                <p className="mt-1 text-sm text-coconut">{event.body}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="mt-10">
        <h2 className="text-2xl text-ink">Preservation notes</h2>
        <p className="mt-3 text-sm leading-relaxed text-coconut">
          This page is a finding aid drawn from the public cultural-property
          list and, where available, the walking-tour notes already used on this
          site. It is not a conservation survey. Condition, occupancy, and
          interior access can change; confirm with owners or the municipal
          tourism office before visiting.
        </p>
      </section>

      {profile.nearby.length > 0 ? (
        <section className="mt-10">
          <h2 className="text-2xl text-ink">Nearby listed properties</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {profile.nearby.map((near) => (
              <li key={near.id}>
                <Link
                  href={catalogHref(near.id)}
                  className="glass-card block p-4 transition hover:-translate-y-0.5"
                >
                  <p className="font-semibold text-ink">{catalogDisplayName(near.name)}</p>
                  <p className="mt-1 text-xs text-muted">
                    {near.address} · {near.distanceLabel}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {visitLinks.length > 0 ? (
        <RelatedLinks title="Continue the visit" links={visitLinks} />
      ) : null}

      {profile.related.length > 0 ? (
        <section className="mt-10">
          <h2 className="text-2xl text-ink">Other {profile.kindLabel.toLowerCase()} records</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {profile.related.map((relatedItem) => (
              <li key={relatedItem.id}>
                <Link
                  href={catalogHref(relatedItem.id)}
                  className="inline-block rounded-full bg-card px-3 py-1 text-sm text-ink ring-1 ring-coconut/15 hover:ring-terracotta"
                >
                  {catalogDisplayName(relatedItem.name)}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <ContentGap items={profile.gaps} />
      <RelatedLinks links={related} />

      <section className="mt-10">
        <h2 className="text-xl text-ink">Sources</h2>
        <ul className="mt-2 space-y-1 text-sm">
          <li>
            <a
              href={profile.source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-terracotta hover:underline"
            >
              {profile.source.label}
            </a>
          </li>
          {walkStop?.sources.map((source) => (
            <li key={source.url}>
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-terracotta hover:underline"
              >
                {source.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
