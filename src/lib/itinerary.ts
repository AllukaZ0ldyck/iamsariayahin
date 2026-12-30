import { itineraryTemplates } from "@/data/tourism";
import type { ItineraryStop, ItineraryTemplate, ItineraryVibe } from "@/types/content";

export const vibeOptions: {
  vibe: ItineraryVibe;
  label: string;
  description: string;
}[] = [
  {
    vibe: "heritage-food",
    label: "Heritage & Food",
    description: "Ancestral houses, church, pinagong, and the market.",
  },
  {
    vibe: "beach-chill",
    label: "Beach & Chill",
    description: "Eco-Tourism Road resorts and black-sand downtime.",
  },
  {
    vibe: "nature-pilgrimage",
    label: "Nature & Pilgrimage",
    description: "Respectful Banahaw foothill day with permits and a guide.",
  },
];

export type ItineraryOptions = {
  vibe: ItineraryVibe;
  hours: "half" | "full";
  start: "lucena" | "poblacion";
  rain: boolean;
};

export function buildItinerary(options: ItineraryOptions | ItineraryVibe): ItineraryTemplate {
  const resolved: ItineraryOptions =
    typeof options === "string"
      ? { vibe: options, hours: "full", start: "poblacion", rain: false }
      : options;
  const found =
    itineraryTemplates.find((template) => template.vibe === resolved.vibe) ??
    itineraryTemplates[0];

  let stops: ItineraryStop[] = [...found.stops];
  if (resolved.start === "lucena") {
    stops = [
      {
        time: "7:15 AM",
        title: "Jeepney from Lucena Grand Terminal",
        detail:
          "Ride toward Sariaya poblacion. The 2025 estimate on this site is ₱25–₱35; confirm on board.",
        location: "Lucena Grand Terminal",
        href: "/community#fares",
        hrefLabel: "Fare notes",
      },
      ...stops,
    ];
  }
  if (resolved.hours === "half") {
    stops = stops.slice(0, Math.max(3, Math.ceil(stops.length / 2)));
    stops.push({
      time: "1:00 PM",
      title: "Head back while daylight is easy",
      detail: "A half-day plan keeps the last stop close to the highway or plaza.",
    });
  }
  if (resolved.rain) {
    stops = stops.map((stop, index) =>
      index === 1
        ? {
            ...stop,
            detail: `${stop.detail} If rain is heavy, swap outdoor walking for the church interior, a covered market aisle, or a resort pavilion.`,
          }
        : stop,
    );
  }

  return {
    ...found,
    blurb: `${found.blurb} ${
      resolved.hours === "half" ? "Half-day edit." : "Full-day edit."
    } ${resolved.rain ? "Rain plan included." : ""}`.trim(),
    stops,
  };
}
