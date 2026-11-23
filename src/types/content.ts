export type Source = {
  label: string;
  url: string;
};

export type Confidence = "official" | "listed" | "estimate";

export type Coordinates = {
  lat: number;
  lng: number;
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

export type LocalBusiness = {
  id: string;
  name: string;
  category: string;
  description: string;
  address: string;
  phone?: string;
  hours?: string;
  sources: Source[];
};

export type BulletinItem = {
  id: string;
  title: string;
  category: "announcement" | "health" | "sports" | "youth" | "livelihood";
  summary: string;
  dateLabel: string;
  sample: boolean;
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
  sources: Source[];
};

export type EcoGuideline = {
  id: string;
  title: string;
  body: string;
};

export type ItineraryVibe = "heritage-food" | "beach-chill" | "nature-pilgrimage";

export type ItineraryStop = {
  time: string;
  title: string;
  detail: string;
};

export type ItineraryTemplate = {
  vibe: ItineraryVibe;
  label: string;
  blurb: string;
  stops: ItineraryStop[];
};
