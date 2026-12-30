export type Source = {
  label: string;
  url: string;
};

export type Confidence = "official" | "listed" | "estimate";

export type Coordinates = {
  lat: number;
  lng: number;
};

export type MediaImage = {
  src: string;
  alt: string;
  credit: string;
  license: string;
  sourceUrl: string;
};

export type HeritageStop = {
  id: string;
  name: string;
  shortName: string;
  category: "church" | "ancestral-house" | "civic" | "plaza";
  year?: string;
  architect?: string;
  address: string;
  coordinates: Coordinates;
  summary: string;
  trivia: string[];
  visitNote?: string;
  nationalHeritage?: boolean;
  image?: MediaImage;
  illustrationId?:
    | "church"
    | "plaza"
    | "enriquez"
    | "municipal-hall"
    | "gala-rodriguez"
    | "villa-sariaya";
  comparison?: {
    beforeLabel: string;
    afterLabel: string;
    beforeSrc: string;
    afterSrc: string;
    credit: string;
  };
  sources: Source[];
};

export type WalkingRoute = {
  id: string;
  name: string;
  stopIds: string[];
  description: string;
};

export type BarangayZone =
  | "poblacion"
  | "upland"
  | "plains"
  | "coastal";

export type ElevationZoneId =
  | "banahaw"
  | "upland"
  | "poblacion"
  | "plains"
  | "coastal";

export type BarangayPhoto = MediaImage & {
  scope: "place" | "coast" | "range" | "festival";
  caption: string;
};

export type BarangayNeighbor = {
  name: string;
  slug: string | null;
};

export type PopulationPoint = {
  year: number;
  population: number;
};

export type BarangayPlace = {
  name: string;
  kind: string;
  source: string;
  note?: string;
};

export type Barangay = {
  slug: string;
  name: string;
  zone: BarangayZone;
  classification: "Urban" | "Rural" | "Sub-Urban";
  landAreaHa: number;
  population2020: number;
  livelihood: string;
  landmarks: string[];
  coastal?: boolean;
  notes?: string;
  sources: Source[];
  psgc: string;
  coordinates: Coordinates;
  elevationM: number;
  population2015: number;
  populationChangePct: number;
  annualGrowthPct: number;
  populationSharePct: number;
  populationSeries: PopulationPoint[];
  households2015: number;
  averageHouseholdSize2015: number;
  households1990: number;
  medianAge2015: number;
  youthDependency2015: number;
  oldAgeDependency2015: number;
  areaRank: number;
  populationRank: number;
  densityPerKm2: number;
  neighbors: BarangayNeighbor[];
  places: BarangayPlace[];
  summary: string;
  philatlasUrl: string;
  image: BarangayPhoto | null;
  gallery: BarangayPhoto[];
};

export type FestivalTradition = {
  id: string;
  name: string;
  summary: string;
};

export type CalendarEvent = {
  id: string;
  name: string;
  month: number;
  day?: number;
  recurring: boolean;
  summary: string;
  location?: string;
};

export type Delicacy = {
  id: string;
  name: string;
  summary: string;
  whereToFind: string;
  note?: string;
  image?: MediaImage;
  sources: Source[];
};

export type Hotline = {
  id: string;
  name: string;
  agency: string;
  phone: string;
  tel: string;
  address?: string;
  hours?: string;
  confidence: Confidence;
  note?: string;
  sources: Source[];
};

export type FareRow = {
  id: string;
  route: string;
  mode: string;
  fare: string;
  notes?: string;
};

export type FareEstimatePlace = {
  id: string;
  label: string;
  kind: "hub" | "poblacion" | "coastal" | "barangay";
};

export type FareEstimateSegment = {
  from: string;
  to: string;
  mode: "jeepney" | "tricycle";
  minPhp: number;
  maxPhp: number;
  note?: string;
};

export type LocalBusiness = {
  id: string;
  name: string;
  category: string;
  description: string;
  address: string;
  phone?: string;
  hours?: string;
  image?: MediaImage;
  sources: Source[];
};

export type BulletinItem = {
  id: string;
  title: string;
  category: "announcement" | "health" | "sports" | "youth" | "livelihood";
  summary: string;
  dateLabel: string;
  sample: boolean;
  href?: string;
  sourceLabel?: string;
};

export type GalleryCategory =
  | "heritage"
  | "town"
  | "coast"
  | "culture"
  | "food"
  | "barangay";

export type GalleryPhoto = MediaImage & {
  id: string;
  caption: string;
  category: GalleryCategory;
};

export type HeritageCatalogKind =
  | "house"
  | "church"
  | "school"
  | "cemetery"
  | "plaza"
  | "civic"
  | "ruins";

export type HeritageCatalogItem = {
  id: string;
  name: string;
  description: string;
  address: string;
  kind: HeritageCatalogKind;
  lat: number | null;
  lng: number | null;
};

export type QuizTrail = "heritage" | "agawan" | "barangay" | "civic";

export type QuizQuestion = {
  id: string;
  prompt: string;
  choices: string[];
  answer: number;
  explain: string;
  trail: QuizTrail;
};

export type Resort = {
  id: string;
  name: string;
  barangay: string;
  tags: ("day-tour" | "overnight" | "pool" | "beachfront")[];
  amenities: string[];
  directions: string;
  phone?: string;
  note?: string;
  image?: MediaImage;
  sources: Source[];
};

export type EcoGuideline = {
  id: string;
  title: string;
  body: string;
};

export type ItineraryVibe = "heritage-food" | "beach-chill" | "nature-pilgrimage";

export type ContentLink = {
  href: string;
  label: string;
};

export type ItineraryStop = {
  time: string;
  title: string;
  detail: string;
  location?: string;
  href?: string;
  hrefLabel?: string;
  links?: ContentLink[];
};

export type ItineraryTemplate = {
  vibe: ItineraryVibe;
  label: string;
  blurb: string;
  stops: ItineraryStop[];
};

export type HistoryEvent = {
  id: string;
  year: string;
  sortYear: number;
  title: string;
  body: string;
  heritageIds?: string[];
  barangaySlugs?: string[];
  photoIds?: string[];
  extraLinks?: ContentLink[];
};
