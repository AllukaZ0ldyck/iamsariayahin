import type { Barangay, BarangayZone, Source } from "@/types/content";
import factsJson from "@/data/barangayFacts.json";
import { churchCenter } from "@/data/heritage";
import { haversineKm, formatKm } from "@/lib/geo";

const facts = factsJson as Record<
  string,
  Omit<
    Barangay,
    | "slug"
    | "name"
    | "zone"
    | "classification"
    | "landAreaHa"
    | "population2020"
    | "livelihood"
    | "landmarks"
    | "coastal"
    | "notes"
    | "sources"
  >
>;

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
    landmarks: ["LGU ambulance unit blessed 21 December 2026"],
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
    landmarks: ["Coastal resort strip (Tayabas Bay)", "LGU ambulance unit blessed 21 December 2026"],
  },
  {
    slug: "bignay-2",
    name: "Bignay 2",
    classification: "Rural",
    landAreaHa: 728.9,
    population2020: 3857,
    landmarks: ["Monte Vista Beach Resort", "Villa del Prado Resort", "LGU ambulance unit blessed 21 December 2026"],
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
    landmarks: [
      "Historic first Christian settlement on Tayabas Bay",
      "LGU ambulance unit blessed 21 December 2026",
    ],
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
    landmarks: ["Mount Banahaw foothills", "LGU ambulance unit blessed 21 December 2026"],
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
    landmarks: ["LGU ambulance unit blessed 21 December 2026"],
  },
  {
    slug: "gibanga",
    name: "Gibanga",
    classification: "Rural",
    landAreaHa: 546.7,
    population2020: 3752,
    landmarks: [
      "ACE Medical Center – Sariaya",
      "LGU ambulance unit blessed 21 December 2026",
    ],
  },
  {
    slug: "guisguis-san-roque",
    name: "Guisguis San Roque",
    classification: "Rural",
    landAreaHa: 448.54,
    population2020: 2645,
    landmarks: ["Coastal barangay along Tayabas Bay", "LGU ambulance unit blessed 21 December 2026"],
  },
  {
    slug: "guisguis-talon",
    name: "Guisguis Talon",
    classification: "Rural",
    landAreaHa: 530.65,
    population2020: 4376,
    landmarks: ["Paraiso Beach Resort", "Dalampasigan Beach Resort", "LGU ambulance unit blessed 21 December 2026"],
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
    landmarks: ["LGU ambulance unit blessed 21 December 2026"],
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
    landmarks: ["Listed among the municipal coastal barangays", "LGU ambulance unit blessed 21 December 2026"],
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
    landmarks: ["LGU ambulance unit blessed 21 December 2026"],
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
    landmarks: ["LGU ambulance unit blessed 21 December 2026"],
  },
  {
    slug: "sampaloc-2",
    name: "Sampaloc 2",
    classification: "Rural",
    landAreaHa: 1023.24,
    population2020: 6862,
    landmarks: [
      "Area of the newer municipal hall complex",
      "Sariaya Agri-Trading Center tiangge (opened July 2026)",
    ],
  },
  {
    slug: "sampaloc-bogon",
    name: "Sampaloc Bogon",
    classification: "Rural",
    landAreaHa: 1675.03,
    population2020: 1255,
    landmarks: ["Largest barangay by land area; Banahaw foothills", "LGU ambulance unit blessed 21 December 2026"],
    notes:
      "Largest barangay on the municipal land-area table. Wikipedia’s topography places part of the town’s 1,200 m high ground here, shared with Concepcion Banahaw.",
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
    landmarks: ["CasadoR Beach Resort area", "Coastal access via Eco-Tourism Road", "LGU ambulance unit blessed 21 December 2026"],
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
      "Tumbaga church ruins / Lumangbayan site",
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
  const profile = facts[item.slug];
  if (!profile) {
    throw new Error(`Missing barangay profile for ${item.slug}`);
  }
  const sources: Source[] = [
    { label: `PhilAtlas – ${item.name}`, url: profile.philatlasUrl },
    wikiSource,
    municipalSource,
    philAtlasSource,
  ];
  if (profile.places.some((place) => place.source === "OpenStreetMap")) {
    sources.push({
      label: "OpenStreetMap contributors",
      url: "https://www.openstreetmap.org/copyright",
    });
  }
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
    sources,
    ...profile,
  };
});

export function getBarangay(slug: string) {
  return barangays.find((b) => b.slug === slug);
}

export function distanceFromTownProper(slug: string) {
  const point = facts[slug]?.coordinates;
  if (!point) return null;
  const km = haversineKm(churchCenter, point);
  return {
    km,
    label: formatKm(km),
    note: "Straight-line from St. Francis of Assisi Parish Church to the PhilAtlas reference point. Road distance is longer.",
  };
}

export function allBarangaySlugs() {
  return barangays.map((b) => b.slug);
}
