import { itineraryTemplates } from "@/data/tourism";
import type { ItineraryTemplate, ItineraryVibe } from "@/types/content";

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

export function buildItinerary(vibe: ItineraryVibe): ItineraryTemplate {
  const found = itineraryTemplates.find((t) => t.vibe === vibe);
  if (!found) {
    return itineraryTemplates[0];
  }
  return found;
}
