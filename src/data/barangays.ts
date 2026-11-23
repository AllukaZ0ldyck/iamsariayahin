import type { Barangay, BarangayZone, Source } from "@/types/content";
import { churchCenter } from "@/data/heritage";
import { haversineKm, formatKm } from "@/lib/geo";

const wikiSource: Source = {
  label: "Wikipedia – Sariaya (barangay table)",
  url: "https://en.wikipedia.org/wiki/Sariaya",
};

const municipalSource: Source = {
  label: "Municipality of Sariaya – About",
  url: "https://www.sariaya.gov.ph/2020/10/12/about-sariaya/",
};

const philAtlasSource: Source = {
  label: "PhilAtlas – Sariaya",
  url: "https://www.philatlas.com/luzon/r04a/quezon/sariaya.html",
};

/** Approximate centroids for crow-flies distance from the church. */
const centroids: Record<string, { lat: number; lng: number }> = {
  "barangay-1": { lat: 13.9638, lng: 121.5232 },
  "barangay-2": { lat: 13.9642, lng: 121.5245 },
  "barangay-3": { lat: 13.9628, lng: 121.5228 },
  "barangay-4": { lat: 13.9645, lng: 121.5255 },
  "barangay-5": { lat: 13.9622, lng: 121.5248 },
  "barangay-6": { lat: 13.9632, lng: 121.5222 },
  antipolo: { lat: 13.98, lng: 121.5 },
  balubal: { lat: 13.97, lng: 121.51 },
  "bignay-1": { lat: 13.85, lng: 121.48 },
  "bignay-2": { lat: 13.845, lng: 121.475 },
  bucal: { lat: 13.95, lng: 121.49 },
  canda: { lat: 13.955, lng: 121.5 },
  castanas: { lat: 13.86, lng: 121.46 },
  "concepcion-1": { lat: 13.99, lng: 121.52 },
  "concepcion-banahaw": { lat: 14.02, lng: 121.5 },
  "concepcion-palasan": { lat: 13.985, lng: 121.51 },
  "concepcion-pinagbakuran": { lat: 13.995, lng: 121.505 },
  gibanga: { lat: 13.945, lng: 121.515 },
  "guisguis-san-roque": { lat: 13.855, lng: 121.49 },
  "guisguis-talon": { lat: 13.85, lng: 121.495 },
  "janagdong-1": { lat: 13.96, lng: 121.5 },
  "janagdong-2": { lat: 13.958, lng: 121.495 },
  limbon: { lat: 13.94, lng: 121.505 },
  "lutucan-1": { lat: 13.97, lng: 121.54 },
  "lutucan-bata": { lat: 13.968, lng: 121.535 },
  "lutucan-malabag": { lat: 13.972, lng: 121.538 },
  "mamala-1": { lat: 13.99, lng: 121.49 },
  "mamala-2": { lat: 13.985, lng: 121.495 },
  "manggalang-1": { lat: 13.93, lng: 121.48 },
  "manggalang-bantilan": { lat: 13.925, lng: 121.475 },
  "manggalang-kiling": { lat: 13.88, lng: 121.47 },
  "manggalang-tulo-tulo": { lat: 13.92, lng: 121.485 },
  montecillo: { lat: 13.975, lng: 121.505 },
  morong: { lat: 13.965, lng: 121.49 },
  pili: { lat: 13.95, lng: 121.52 },
  "sampaloc-1": { lat: 14.0, lng: 121.515 },
  "sampaloc-2": { lat: 13.995, lng: 121.52 },
  "sampaloc-bogon": { lat: 14.03, lng: 121.505 },
  "sampaloc-santo-cristo": { lat: 13.99, lng: 121.53 },
  "talaan-aplaya": { lat: 13.86, lng: 121.5 },
  "talaan-pantoc": { lat: 13.88, lng: 121.505 },
  "tumbaga-1": { lat: 13.955, lng: 121.51 },
  "tumbaga-2": { lat: 13.952, lng: 121.508 },
};

const coastalSlugs = new Set([
  "bignay-1",
  "bignay-2",
  "castanas",
  "guisguis-san-roque",
  "guisguis-talon",
  "talaan-aplaya",
  "manggalang-kiling",
]);

function zoneFor(
  slug: string,
  classification: Barangay["classification"],
): BarangayZone {
  if (classification === "Urban") return "poblacion";
  if (coastalSlugs.has(slug)) return "coastal";
  if (
    [
      "concepcion-banahaw",
      "sampaloc-bogon",
      "sampaloc-1",
      "sampaloc-2",
      "sampaloc-santo-cristo",
      "mamala-1",
      "mamala-2",
    ].includes(slug)
  ) {
    return "upland";
  }
  return "plains";
}

function livelihoodFor(zone: BarangayZone): string {
  switch (zone) {
    case "poblacion":
      return "Commerce, services, and civic life along Maharlika Highway / General Luna Street";
    case "coastal":
      return "Fishing, beach-resort tourism on black volcanic sand, and coastal agriculture";
    case "upland":
      return "Foothill agriculture, coconut, and proximity to Mount Banahaw pilgrimage / forest edge";
    default:
      return "Coconut/copra, rice, corn, banana, and mixed vegetable farming on the agricultural plains";
  }
}

type RawBarangay = {
  slug: string;
  name: string;
  classification: Barangay["classification"];
  landAreaHa: number;
  population2020: number;
  landmarks?: string[];
  notes?: string;
};

const raw: RawBarangay[] = [
  {
    slug: "antipolo",
    name: "Antipolo",
    classification: "Rural",
    landAreaHa: 490.6,
    population2020: 1888,
  },
  {
    slug: "balubal",
    name: "Balubal",
    classification: "Rural",
    landAreaHa: 560.68,
    population2020: 5304,
    landmarks: ["Balai Sadyaya Resort area (Kamagong Road)"],
  },
  {
    slug: "bignay-1",
    name: "Bignay 1",
    classification: "Rural",
    landAreaHa: 630.8,
    population2020: 6105,
    landmarks: ["Coastal resort strip (Tayabas Bay)"],
  },
  {
    slug: "bignay-2",
    name: "Bignay 2",
    classification: "Rural",
    landAreaHa: 728.9,
    population2020: 3857,
    landmarks: ["Monte Vista Beach Resort", "Villa del Prado Resort"],
  },
  {
    slug: "bucal",
    name: "Bucal",
    classification: "Rural",
    landAreaHa: 518.63,
    population2020: 3408,
  },
  {
    slug: "canda",
    name: "Canda",
    classification: "Rural",
    landAreaHa: 588.71,
    population2020: 3052,
  },
  {
    slug: "castanas",
    name: "Castañas",
    classification: "Rural",
    landAreaHa: 876.1,
    population2020: 7120,
    landmarks: ["Historic first Christian settlement on Tayabas Bay"],
    notes:
      "Documented as the seaside Tagalog settlement where Augustinian and later Franciscan missions began.",
  },
  {
    slug: "concepcion-1",
    name: "Concepcion 1",
    classification: "Rural",
    landAreaHa: 827.0,
    population2020: 5764,
  },
  {
    slug: "concepcion-banahaw",
    name: "Concepcion Banahaw",
    classification: "Rural",
    landAreaHa: 1345.0,
    population2020: 3411,
    landmarks: ["Mount Banahaw foothills"],
    notes:
      "Among the highest barangays; municipal descriptions cite elevations approaching 1,200 m in this zone.",
  },
  {
    slug: "concepcion-palasan",
    name: "Concepcion Palasan",
    classification: "Rural",
    landAreaHa: 939.14,
    population2020: 7680,
  },
  {
    slug: "concepcion-pinagbakuran",
    name: "Concepcion Pinagbakuran",
    classification: "Rural",
    landAreaHa: 714.9,
    population2020: 3050,
  },
  {
    slug: "gibanga",
    name: "Gibanga",
    classification: "Rural",
    landAreaHa: 546.7,
    population2020: 3752,
  },
  {
    slug: "guisguis-san-roque",
    name: "Guisguis San Roque",
    classification: "Rural",
    landAreaHa: 448.54,
    population2020: 2645,
    landmarks: ["Coastal barangay along Tayabas Bay"],
  },
  {
    slug: "guisguis-talon",
    name: "Guisguis Talon",
    classification: "Rural",
    landAreaHa: 530.65,
    population2020: 4376,
    landmarks: ["Paraiso Beach Resort", "Dalampasigan Beach Resort"],
  },
  {
    slug: "janagdong-1",
    name: "Janagdong 1",
    classification: "Rural",
    landAreaHa: 518.63,
    population2020: 3935,
  },
  {
    slug: "janagdong-2",
    name: "Janagdong 2",
    classification: "Rural",
    landAreaHa: 672.8,
    population2020: 3242,
  },
  {
    slug: "limbon",
    name: "Limbon",
    classification: "Rural",
    landAreaHa: 280.34,
    population2020: 1428,
  },
  {
    slug: "lutucan-1",
    name: "Lutucan 1",
    classification: "Rural",
    landAreaHa: 392.5,
    population2020: 4961,
  },
  {
    slug: "lutucan-bata",
    name: "Lutucan Bata",
    classification: "Rural",
    landAreaHa: 490.6,
    population2020: 2498,
  },
  {
    slug: "lutucan-malabag",
    name: "Lutucan Malabag",
    classification: "Rural",
    landAreaHa: 497.6,
    population2020: 4847,
  },
  {
    slug: "mamala-1",
    name: "Mamala 1",
    classification: "Rural",
    landAreaHa: 441.07,
    population2020: 3187,
  },
  {
    slug: "mamala-2",
    name: "Mamala 2",
    classification: "Sub-Urban",
    landAreaHa: 442.0,
    population2020: 6016,
    notes: "Classified as the municipality’s sole sub-urban barangay.",
  },
  {
    slug: "manggalang-1",
    name: "Manggalang 1",
    classification: "Rural",
    landAreaHa: 1198.43,
    population2020: 6966,
  },
  {
    slug: "manggalang-bantilan",
    name: "Manggalang Bantilan",
    classification: "Rural",
    landAreaHa: 672.8,
    population2020: 4073,
  },
  {
    slug: "manggalang-kiling",
    name: "Manggalang Kiling",
    classification: "Rural",
    landAreaHa: 616.85,
    population2020: 3125,
    landmarks: ["Listed among the municipal coastal barangays"],
  },
  {
    slug: "manggalang-tulo-tulo",
    name: "Manggalang Tulo-Tulo",
    classification: "Rural",
    landAreaHa: 623.8,
    population2020: 3209,
  },
  {
    slug: "montecillo",
    name: "Montecillo",
    classification: "Rural",
    landAreaHa: 658.79,
    population2020: 4271,
  },
  {
    slug: "morong",
    name: "Morong",
    classification: "Rural",
    landAreaHa: 434.53,
    population2020: 2098,
  },
  {
    slug: "pili",
    name: "Pili",
    classification: "Rural",
    landAreaHa: 448.54,
    population2020: 4196,
  },
  {
    slug: "barangay-1",
    name: "Barangay 1 (Poblacion)",
    classification: "Urban",
    landAreaHa: 8.5,
    population2020: 1867,
    landmarks: ["Heritage Zone – town core"],
  },
  {
    slug: "barangay-2",
    name: "Barangay 2 (Poblacion)",
    classification: "Urban",
    landAreaHa: 14.5,
    population2020: 1206,
    landmarks: ["Heritage Zone – town core"],
  },
  {
    slug: "barangay-3",
    name: "Barangay 3 (Poblacion)",
    classification: "Urban",
    landAreaHa: 7.0,
    population2020: 1184,
    landmarks: ["Heritage Zone – town core"],
  },
  {
    slug: "barangay-4",
    name: "Barangay 4 (Poblacion)",
    classification: "Urban",
    landAreaHa: 16.6,
    population2020: 3545,
    landmarks: ["Sariaya Rural Health Unit (Marichi Subdivision)"],
  },
  {
    slug: "barangay-5",
    name: "Barangay 5 (Poblacion)",
    classification: "Urban",
    landAreaHa: 7.5,
    population2020: 1037,
    landmarks: ["Heritage Zone – town core"],
  },
  {
    slug: "barangay-6",
    name: "Barangay 6 (Poblacion)",
    classification: "Urban",
    landAreaHa: 6.0,
    population2020: 1207,
    landmarks: ["Municipal Building address (Poblacion 6)"],
  },
  {
    slug: "sampaloc-1",
    name: "Sampaloc 1",
    classification: "Rural",
    landAreaHa: 1037.26,
    population2020: 2603,
  },
  {
    slug: "sampaloc-2",
    name: "Sampaloc 2",
    classification: "Rural",
    landAreaHa: 1023.24,
    population2020: 6862,
    landmarks: ["Area of the newer municipal hall complex"],
  },
  {
    slug: "sampaloc-bogon",
    name: "Sampaloc Bogon",
    classification: "Rural",
    landAreaHa: 1675.03,
    population2020: 1255,
    landmarks: ["Largest barangay by land area; Banahaw foothills"],
    notes: "Least populous barangay in several census snapshots.",
  },
  {
    slug: "sampaloc-santo-cristo",
    name: "Sampaloc Santo Cristo",
    classification: "Rural",
    landAreaHa: 911.11,
    population2020: 9007,
    landmarks: ["Most populous barangay (2020 census)"],
  },
  {
    slug: "talaan-aplaya",
    name: "Talaan Aplaya",
    classification: "Rural",
    landAreaHa: 553.67,
    population2020: 3011,
    landmarks: ["CasadoR Beach Resort area", "Coastal access via Eco-Tourism Road"],
  },
  {
    slug: "talaan-pantoc",
    name: "Talaan Pantoc",
    classification: "Rural",
    landAreaHa: 273.33,
    population2020: 2322,
  },
  {
    slug: "tumbaga-1",
    name: "Tumbaga 1",
    classification: "Rural",
    landAreaHa: 518.63,
    population2020: 4903,
    landmarks: [
      "Sentrong Pamilihan ng Produktong Agrikultura sa Quezon (bagsakan)",
    ],
    notes:
      "Associated with the historic Lumangbayan / Tumbaga town site destroyed in the 18th century disasters.",
  },
  {
    slug: "tumbaga-2",
    name: "Tumbaga 2",
    classification: "Rural",
    landAreaHa: 336.41,
    population2020: 2395,
    notes:
      "2020 population 2,395 per PhilAtlas (Wikipedia’s barangay table repeats the 2015 figure of 1,936).",
  },
];

export const zoneLabels: Record<BarangayZone, string> = {
  poblacion: "Poblacion (1–6)",
  upland: "Upland / Mt. Banahaw Foothills",
  plains: "Agricultural Plains",
  coastal: "Coastal / Tayabas Bay",
};

export const zoneDisclaimer =
  "Zone filters are a visitor-facing geography guide, not a PSA legal classification. Coastal membership follows the municipal site’s list of seven coastal barangays (Wikipedia’s narrative mentions six).";

export const barangays: Barangay[] = raw.map((item) => {
  const zone = zoneFor(item.slug, item.classification);
  return {
    slug: item.slug,
    name: item.name,
    zone,
    classification: item.classification,
    landAreaHa: item.landAreaHa,
    population2020: item.population2020,
    livelihood: livelihoodFor(zone),
    landmarks: item.landmarks ?? [],
    coastal: coastalSlugs.has(item.slug),
    notes: item.notes,
    sources: [wikiSource, municipalSource, philAtlasSource],
  };
});

export function getBarangay(slug: string) {
  return barangays.find((b) => b.slug === slug);
}

export function distanceFromTownProper(slug: string) {
  const point = centroids[slug];
  if (!point) return null;
  const km = haversineKm(churchCenter, point);
  return {
    km,
    label: formatKm(km),
    note: "Straight-line (as the crow flies) from St. Francis of Assisi Parish Church — road distance is longer.",
  };
}

export function allBarangaySlugs() {
  return barangays.map((b) => b.slug);
}
