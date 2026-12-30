import { barangays } from "@/data/barangays";
import { heritageStops, relatedHeritageNotes } from "@/data/heritage";
import { heritageCatalog } from "@/data/heritageCatalog";
import { calendarEvents, delicacies } from "@/data/festivals";
import { resorts } from "@/data/tourism";
import { hotlines, localBusinesses } from "@/data/directory";
import { legislationCatalog, kindLabels } from "@/data/legislation";
import { historyEvents } from "@/data/history";
import { notablePeople } from "@/data/civic";
import { catalogHref, catalogIdForStop } from "@/lib/heritageLinks";
import { catalogDisplayName, stripCatalogHtml } from "@/lib/heritageProfile";

export type SearchHit = {
  id: string;
  title: string;
  href: string;
  kind: string;
  snippet: string;
};

const pages: SearchHit[] = [
  {
    id: "page-home",
    title: "Home exhibition",
    href: "/",
    kind: "Page",
    snippet: "Interactive town journey from Banahaw to Tayabas Bay.",
  },
  {
    id: "page-heritage",
    title: "Heritage walking tour",
    href: "/heritage",
    kind: "Page",
    snippet: "Poblacion map, passport, and cultural-property catalog.",
  },
  {
    id: "page-barangays",
    title: "Barangay atlas",
    href: "/barangays",
    kind: "Page",
    snippet: "Interactive map, search, and compare for all 43 barangays.",
  },
  {
    id: "page-culture",
    title: "Agawan and culture",
    href: "/culture",
    kind: "Page",
    snippet: "Festival walkthrough, calendar, and delicacies.",
  },
  {
    id: "page-explore",
    title: "Explore beaches and Banahaw",
    href: "/explore",
    kind: "Page",
    snippet: "Resorts, eco-guidelines, and day-trip builder.",
  },
  {
    id: "page-community",
    title: "Taga-Sariaya hub",
    href: "/community",
    kind: "Page",
    snippet: "Officials, hotlines, fares, schools, and bulletin.",
  },
  {
    id: "page-discover",
    title: "Discover Sariaya",
    href: "/discover",
    kind: "Page",
    snippet: "Photo gallery, quiz, climate, and census timeline.",
  },
  {
    id: "page-legislation",
    title: "Legislative information system",
    href: "/legislation",
    kind: "Page",
    snippet: "Ordinances, resolutions, sessions, and Sangguniang Bayan records.",
  },
  {
    id: "page-history",
    title: "History of Sariaya",
    href: "/history",
    kind: "Page",
    snippet: "Town chronology from Castañas to the present municipal hall.",
  },
];

function hit(
  id: string,
  title: string,
  href: string,
  kind: string,
  snippet: string,
): SearchHit {
  return { id, title, href, kind, snippet };
}

export const searchIndex: SearchHit[] = [
  ...pages,
  ...heritageStops.map((stop) => {
    const catalogId = catalogIdForStop(stop.id);
    return hit(
      stop.id,
      stop.name,
      catalogId ? catalogHref(catalogId) : "/heritage",
      "Heritage stop",
      stop.summary,
    );
  }),
  ...historyEvents.map((event) =>
    hit(`history-${event.id}`, event.title, `/history#${event.id}`, "History", event.body),
  ),
  ...notablePeople.map((person) =>
    hit(`person-${person.name}`, person.name, "/community", "Person", person.note),
  ),
  ...relatedHeritageNotes.map((note) =>
    hit(
      `related-${note.name}`,
      note.name,
      "catalogId" in note && note.catalogId
        ? catalogHref(note.catalogId)
        : "/heritage",
      "Heritage note",
      note.note,
    ),
  ),
  ...heritageCatalog.map((item) =>
    hit(
      `catalog-${item.id}`,
      catalogDisplayName(item.name),
      catalogHref(item.id),
      "Cultural property",
      [stripCatalogHtml(item.description), item.address].filter(Boolean).join(" · "),
    ),
  ),
  ...barangays.map((b) =>
    hit(
      `brgy-${b.slug}`,
      b.name,
      `/barangays/${b.slug}`,
      "Barangay",
      b.summary,
    ),
  ),
  ...delicacies.map((d) =>
    hit(`food-${d.id}`, d.name, "/culture", "Delicacy", d.summary),
  ),
  ...calendarEvents.map((event) =>
    hit(`event-${event.id}`, event.name, "/culture", "Calendar", event.summary),
  ),
  ...resorts.map((resort) =>
    hit(
      `resort-${resort.id}`,
      resort.name,
      "/explore",
      "Resort",
      `${resort.barangay} · ${resort.amenities.join(", ")}`,
    ),
  ),
  ...hotlines.map((line) =>
    hit(`hotline-${line.id}`, line.name, "/community", "Hotline", line.phone),
  ),
  ...localBusinesses.map((biz) =>
    hit(`biz-${biz.id}`, biz.name, "/community", "Livelihood", biz.description),
  ),
  ...legislationCatalog.map((item) =>
    hit(
      `law-${item.slug}`,
      item.number ? `${item.number} ${item.shortTitle}` : item.shortTitle,
      `/legislation/${item.slug}`,
      kindLabels[item.kind],
      item.summary,
    ),
  ),
];

export function searchSite(query: string, limit = 12): SearchHit[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  const scored = searchIndex
    .map((item) => {
      const hay = `${item.title} ${item.kind} ${item.snippet}`.toLowerCase();
      if (!hay.includes(q)) return null;
      const titleHit = item.title.toLowerCase().includes(q) ? 2 : 0;
      const startHit = item.title.toLowerCase().startsWith(q) ? 2 : 0;
      return { item, score: titleHit + startHit + (hay.startsWith(q) ? 1 : 0) };
    })
    .filter((row): row is { item: SearchHit; score: number } => Boolean(row))
    .sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title));
  return scored.slice(0, limit).map((row) => row.item);
}
