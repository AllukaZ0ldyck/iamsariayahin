import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BarangayPhoto } from "@/components/BarangayPhoto";
import { barangayPortrait, zoneAtlasLabel } from "@/lib/barangayMedia";
import { Breadcrumbs } from "@/components/internal/Breadcrumbs";
import { ContentGap } from "@/components/internal/ContentGap";
import { RelatedLinks } from "@/components/internal/RelatedLinks";
import {
  allBarangaySlugs,
  distanceFromTownProper,
  getBarangay,
  zoneLabels,
} from "@/data/barangays";
import type { Barangay, BarangayPlace } from "@/types/content";
import { BarangayLegislation } from "@/components/BarangayLegislation";
import { CastanasChapter } from "@/components/CastanasChapter";
import {
  catalogDisplayName,
  catalogHref,
  catalogItemsForBarangay,
} from "@/lib/heritageProfile";
import {
  historyForBarangay,
  relatedLinksForBarangay,
  resortsForBarangay,
} from "@/lib/placeGraph";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return allBarangaySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const barangay = getBarangay(slug);
  if (!barangay) return { title: "Barangay" };
  const portrait = barangayPortrait(barangay);
  return {
    title: barangay.name,
    description: barangay.summary.slice(0, 180),
    openGraph: {
      title: `${barangay.name} · Sariaya`,
      description: barangay.summary.slice(0, 180),
      images: portrait
        ? [{ url: portrait.src, alt: portrait.alt }]
        : undefined,
    },
  };
}

function zoneLead(barangay: Barangay, distanceLabel?: string) {
  if (barangay.zone === "coastal") {
    return `${barangay.name} sits on the Tayabas Bay side of Sariaya. The visitor geography used here follows the municipal coastal list. Black-sand resort listings, when published for this barangay, appear below.`;
  }
  if (barangay.zone === "upland") {
    return `${barangay.name} is grouped with the Mount Banahaw foothills. Elevation at the PhilAtlas reference point is ${barangay.elevationM.toFixed(1)} m. This site does not publish summit routes.`;
  }
  if (barangay.zone === "poblacion") {
    return `${barangay.name} is one of the six urban poblacion barangays. Heritage-zone streets, the church, and civic buildings sit in this town core. Property-to-barangay links remain proximity hints unless a source names the barangay.`;
  }
  return `${barangay.name} is grouped with Sariaya’s agricultural plains${
    distanceLabel ? `, about ${distanceLabel} from the parish church in a straight line` : ""
  }. Crop lists are not published barangay by barangay.`;
}

export default async function BarangayDetailPage({ params }: Props) {
  const { slug } = await params;
  const barangay = getBarangay(slug);
  if (!barangay) notFound();

  const distance = distanceFromTownProper(barangay.slug);
  const peak = Math.max(...barangay.populationSeries.map((point) => point.population));
  const groups = new Map<string, BarangayPlace[]>();
  for (const place of barangay.places) {
    const list = groups.get(place.kind) ?? [];
    list.push(place);
    groups.set(place.kind, list);
  }
  const change = barangay.populationChangePct;
  const heritage = catalogItemsForBarangay(barangay.slug);
  const resorts = resortsForBarangay(barangay);
  const stories = historyForBarangay(barangay.slug);
  const portrait = barangayPortrait(barangay);
  const gaps: string[] = [];
  if (!portrait) {
    gaps.push("No freely licensed photograph of this barangay is on the site yet.");
  }
  if (!barangay.notes) {
    gaps.push(
      "A barangay-specific historical narrative is not published in the sources used here.",
    );
  }
  gaps.push(
    "Livelihood is described at the zone level. Crop lists and employer names are not published barangay by barangay.",
  );
  if (barangay.zone !== "poblacion") {
    gaps.push(
      "A verified barangay fiesta date is not listed. Town-wide feasts stay on the culture calendar.",
    );
  }
  if (heritage.length === 0) {
    gaps.push(
      "No cultural-property record on this site is currently associated with this barangay.",
    );
  }

  const overview =
    barangay.notes ??
    barangay.landmarks[0] ??
    `${barangay.name} is ${/^[aeiou]/i.test(zoneLabels[barangay.zone]) ? "an" : "a"} ${zoneLabels[barangay.zone].toLowerCase()} barangay of Sariaya.`;

  const heritageSection =
    heritage.length > 0 ? (
      <section className="mt-10">
        <h2 className="text-2xl text-ink">Cultural properties linked here</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {heritage.map((item) => (
            <li key={item.id}>
              <Link
                href={catalogHref(item.id)}
                className="glass-card block p-4 transition hover:-translate-y-0.5"
              >
                <p className="font-semibold text-ink">{catalogDisplayName(item.name)}</p>
                <p className="mt-1 text-xs text-muted">{item.address || "Address unpublished"}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    ) : null;

  const resortSection =
    resorts.length > 0 ? (
      <section className="mt-10">
        <h2 className="text-2xl text-ink">Listed resorts in this barangay</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {resorts.map((resort) => (
            <li key={resort.id} className="editorial-panel p-4">
              <p className="font-semibold text-ink">{resort.name}</p>
              <p className="mt-1 text-sm text-coconut">{resort.directions}</p>
              <Link
                href="/explore#resorts"
                className="mt-2 inline-block text-sm font-semibold text-terracotta hover:underline"
              >
                Resort directory →
              </Link>
            </li>
          ))}
        </ul>
      </section>
    ) : barangay.zone === "coastal" ? (
      <section className="mt-10">
        <h2 className="text-2xl text-ink">Coastal visit notes</h2>
        <p className="mt-3 text-sm leading-relaxed text-coconut">
          This barangay is on the municipal coastal list. A named resort listing
          for {barangay.name} is not in the directory used here. Confirm access
          locally before travelling the Eco-Tourism Road.
        </p>
        <Link
          href="/explore#resorts"
          className="mt-3 inline-block text-sm font-semibold text-terracotta hover:underline"
        >
          Open the resort directory →
        </Link>
      </section>
    ) : null;

  return (
    <div className="editorial-page section-shell section-barangays mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <Breadcrumbs
        items={[
          { href: "/", label: "Town" },
          { href: "/barangays", label: "Barangays" },
          { label: barangay.name },
        ]}
      />
      <p className="mt-6 text-xs font-semibold tracking-wide text-banahaw uppercase">
        {zoneAtlasLabel(barangay.zone)} · {zoneLabels[barangay.zone]} ·{" "}
        {barangay.classification}
        {barangay.coastal ? " · Coastal" : ""}
      </p>
      <h1 className="mt-2 text-4xl text-ink sm:text-5xl">{barangay.name}</h1>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-coconut">
        {overview}
      </p>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">
        {barangay.summary}
      </p>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-coconut">
        {zoneLead(barangay, distance?.label)}
      </p>

      {portrait ? (
        <div className="mt-8 overflow-hidden rounded-2xl">
          <BarangayPhoto photo={portrait} />
        </div>
      ) : (
        <div className={`barangay-plate atlas-plate mt-8 zone-${barangay.zone}`}>
          <p className="font-mono-metric text-[10px] tracking-[0.16em] text-terracotta uppercase">
            {zoneAtlasLabel(barangay.zone)}
          </p>
          <p className="mt-2 text-3xl text-ink">{barangay.name}</p>
          <dl className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="text-xs text-muted uppercase">Reference point</dt>
              <dd className="font-mono-metric text-lg text-ink">
                {barangay.coordinates.lat.toFixed(4)}, {barangay.coordinates.lng.toFixed(4)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted uppercase">Elevation</dt>
              <dd className="font-mono-metric text-lg text-ink">
                {barangay.elevationM.toFixed(1)} m
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted uppercase">From the church</dt>
              <dd className="font-mono-metric text-lg text-ink">
                {distance?.label ?? "—"}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted uppercase">Land area</dt>
              <dd className="font-mono-metric text-lg text-ink">
                {barangay.landAreaHa.toLocaleString()} ha
              </dd>
            </div>
          </dl>
          <p className="mt-4 text-sm text-muted">
            No freely licensed photograph of this barangay is on the site yet.
            The plate uses census geography already published on this page.
          </p>
        </div>
      )}

      {barangay.slug === "castanas" ? <CastanasChapter /> : null}

      {barangay.zone === "poblacion" ? heritageSection : null}
      {barangay.zone === "coastal" ? resortSection : null}

      <section className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="editorial-panel p-5">
          <h2 className="text-2xl text-ink">Local identity</h2>
          <p className="mt-3 text-sm leading-relaxed text-coconut">
            {barangay.name} is classified as {barangay.classification.toLowerCase()}{" "}
            and sits in the {zoneLabels[barangay.zone].toLowerCase()} belt of
            Sariaya. In 2020 it ranked {barangay.populationRank} of 43 by
            population and {barangay.areaRank} of 43 by land area.
          </p>
          {barangay.landmarks.length > 0 ? (
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-coconut">
              {barangay.landmarks.map((landmark) => (
                <li key={landmark}>{landmark}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-muted">
              No additional landmark line is recorded for this barangay.
            </p>
          )}
        </div>
        <div className="editorial-panel p-5">
          <h2 className="text-2xl text-ink">Geographic location</h2>
          <p className="mt-3 text-sm leading-relaxed text-coconut">
            PhilAtlas places the reference point at{" "}
            {barangay.coordinates.lat.toFixed(4)}, {barangay.coordinates.lng.toFixed(4)},
            about {barangay.elevationM.toFixed(1)} m above sea level.
            {distance
              ? ` Straight-line distance from the parish church is ${distance.label}.`
              : ""}
          </p>
          <p className="mt-3 font-mono-metric text-xs text-muted">
            PSGC {barangay.psgc} · {barangay.landAreaHa.toLocaleString()} ha
          </p>
          {barangay.zone === "upland" ? (
            <Link
              href="/explore"
              className="mt-3 inline-block text-sm font-semibold text-terracotta hover:underline"
            >
              Banahaw visitor notes →
            </Link>
          ) : null}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl text-ink">History and background</h2>
        {barangay.notes ? (
          <p className="mt-3 text-sm leading-relaxed text-coconut">{barangay.notes}</p>
        ) : (
          <p className="mt-3 text-sm leading-relaxed text-coconut">
            The sources used on this site give census, area, and place lists for{" "}
            {barangay.name}. A longer founding story is not published here.
          </p>
        )}
        {stories.length > 0 ? (
          <ul className="mt-4 space-y-3">
            {stories.map((event) => (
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
        ) : (
          <p className="mt-3 text-sm text-muted">
            No town-chronology event on this site is tied to {barangay.name} in
            the sources used here.
          </p>
        )}
      </section>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Population (2020)" value={barangay.population2020.toLocaleString()} />
        <Stat
          label="Change, 2015–2020"
          value={`${change > 0 ? "+" : ""}${change.toFixed(2)}%`}
          detail={`${barangay.annualGrowthPct.toFixed(2)}% a year`}
        />
        <Stat
          label="Households (2015)"
          value={barangay.households2015.toLocaleString()}
          detail={`${barangay.averageHouseholdSize2015} people each`}
        />
        <Stat label="Median age (2015)" value={String(barangay.medianAge2015)} />
        <Stat label="Land area" value={`${barangay.landAreaHa.toLocaleString()} ha`} detail={`Rank ${barangay.areaRank} of 43`} />
        <Stat
          label="Density"
          value={`${barangay.densityPerKm2.toLocaleString()} / km²`}
          detail="From the 2020 count and the municipal land-area table"
        />
        <Stat
          label="Elevation"
          value={`${barangay.elevationM.toFixed(1)} m`}
          detail="PhilAtlas estimate at the reference point"
        />
        <Stat
          label="From the church"
          value={distance?.label ?? "—"}
          detail={distance ? "Straight line to the PhilAtlas point" : undefined}
        />
      </div>

      <section className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <h2 className="text-2xl text-ink">Population since 1990</h2>
          <p className="mt-2 text-sm text-muted">
            Census counts from PhilAtlas, sourced to the Philippine Statistics Authority.
            Rank {barangay.populationRank} of 43 in 2020, {barangay.populationSharePct}% of Sariaya.
          </p>
          <ol className="mt-4 space-y-2">
            {barangay.populationSeries.map((point) => (
              <li key={point.year} className="grid grid-cols-[3.5rem_1fr_4.5rem] items-center gap-3 text-sm">
                <span className="font-mono-metric text-muted">{point.year}</span>
                <span className="h-2 rounded-full bg-parchment-deep">
                  <span
                    className="block h-2 rounded-full bg-banahaw"
                    style={{ width: `${Math.max(8, (point.population / peak) * 100)}%` }}
                  />
                </span>
                <span className="text-right font-mono-metric text-ink">
                  {point.population.toLocaleString()}
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-coconut">
            In 2015 the youth dependency ratio was {barangay.youthDependency2015} and the old-age dependency ratio was{" "}
            {barangay.oldAgeDependency2015}. Households grew from{" "}
            {barangay.households1990.toLocaleString()} in 1990 to{" "}
            {barangay.households2015.toLocaleString()} in 2015. The household series on PhilAtlas runs through the 2015 census.
          </p>
        </div>

        <div>
          <h2 className="text-2xl text-ink">Borders</h2>
          <p className="mt-2 text-sm text-muted">
            Neighbors from PhilAtlas. Sariaya barangays open their profiles here. Towns outside Sariaya stay as labels.
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {barangay.neighbors.map((neighbor) =>
              neighbor.slug ? (
                <li key={neighbor.name}>
                  <Link
                    href={`/barangays/${neighbor.slug}`}
                    className="inline-block rounded-full bg-card px-3 py-1 text-sm text-ink ring-1 ring-coconut/15 hover:ring-terracotta"
                  >
                    {neighbor.name}
                  </Link>
                </li>
              ) : (
                <li
                  key={neighbor.name}
                  className="inline-block rounded-full bg-parchment-deep px-3 py-1 text-sm text-muted"
                >
                  {neighbor.name}
                </li>
              ),
            )}
          </ul>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl text-ink">Livelihood and economic activities</h2>
        <p className="mt-3 text-coconut">{barangay.livelihood}</p>
        <p className="mt-2 text-sm text-muted">
          This line describes the {zoneLabels[barangay.zone].toLowerCase()} zone.
          It is not a barangay crop census.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl text-ink">Cultural practices</h2>
        {barangay.zone === "poblacion" ? (
          <p className="mt-3 text-sm leading-relaxed text-coconut">
            Town-wide observances such as Agawan, Holy Week, and the parish
            feasts gather in the poblacion. Open the culture calendar for
            verified dates. A separate barangay fiesta list is not published
            here.
          </p>
        ) : (
          <p className="mt-3 text-sm leading-relaxed text-coconut">
            Community religious and harvest customs are real, but a sourced
            fiesta calendar for {barangay.name} is not on this site. Town-wide
            dates stay on the culture page.
          </p>
        )}
        <Link
          href="/culture"
          className="mt-3 inline-block text-sm font-semibold text-terracotta hover:underline"
        >
          Open the culture calendar →
        </Link>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl text-ink">Places</h2>
        <p className="mt-2 max-w-3xl text-sm text-muted">
          Schools, halls, clinics, and chapels come from OpenStreetMap and from published lists already used on this site. A mapped point can sit just across a generalized boundary, and those cases are noted under the place.
        </p>
        {barangay.places.length === 0 ? (
          <p className="mt-4 text-sm text-coconut">
            No named school, hall, or chapel in the current extract falls in this outline.
          </p>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {[...groups.entries()].map(([kind, items]) => (
              <div key={kind} className="rounded-2xl border border-coconut/10 bg-card p-4">
                <h3 className="text-xs font-semibold tracking-wide text-terracotta uppercase">
                  {kind}
                </h3>
                <ul className="mt-2 space-y-2">
                  {items.map((place) => (
                    <li key={place.name}>
                      <p className="text-sm font-medium text-ink">{place.name}</p>
                      <p className="text-xs text-muted">{place.source}</p>
                      {place.note ? (
                        <p className="mt-1 text-xs leading-relaxed text-coconut">{place.note}</p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </section>

      {barangay.zone !== "poblacion" ? heritageSection : null}
      {barangay.zone !== "coastal" ? resortSection : null}

      {barangay.gallery.some(
        (photo) => photo.scope === "place" || photo.scope === "festival",
      ) ? (
        <section className="mt-10">
          <h2 className="text-2xl text-ink">More pictures</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {barangay.gallery
              .filter(
                (photo) => photo.scope === "place" || photo.scope === "festival",
              )
              .map((photo) => (
                <BarangayPhoto key={photo.src + photo.caption} photo={photo} />
              ))}
          </div>
        </section>
      ) : null}

      <BarangayLegislation slug={barangay.slug} />
      <ContentGap items={gaps} />
      <RelatedLinks title="Related stories and next stops" links={relatedLinksForBarangay(barangay.slug)} />

      <section className="mt-10">
        <h2 className="text-xl text-ink">Sources</h2>
        <ul className="mt-2 space-y-1 text-sm">
          {barangay.sources.map((source) => (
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

function Stat({
  label,
  value,
  detail,
}: {
  label: string;
  value: string;
  detail?: string;
}) {
  return (
    <div className="rounded-2xl border border-coconut/10 bg-card p-4">
      <p className="text-xs text-muted uppercase">{label}</p>
      <p className="mt-1 text-2xl text-ink">{value}</p>
      {detail ? <p className="mt-1 text-xs leading-snug text-muted">{detail}</p> : null}
    </div>
  );
}
