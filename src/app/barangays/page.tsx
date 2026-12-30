import type { Metadata } from "next";
import { BarangayExplorer } from "@/components/BarangayExplorer";
import { BarangayCompare } from "@/components/BarangayCompare";
import { BarangayAtlasMapLoader } from "@/components/BarangayAtlasMapLoader";
import { FadeIn } from "@/components/FadeIn";
import { townProfile } from "@/data/heritage";
import { RelatedLinks } from "@/components/internal/RelatedLinks";

export const metadata: Metadata = {
  title: "Barangay & Geography Explorer",
  description:
    "Searchable directory of all 43 barangays of Sariaya, Quezon—filter by poblacion, upland, plains, or coastal zones.",
};

export default function BarangaysPage() {
  return (
    <div className="editorial-page section-shell section-barangays mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <FadeIn>
        <div className="section-masthead atlas-grid px-1 py-1">
        <p className="text-sm font-semibold tracking-[0.18em] text-terracotta uppercase">
          Interactive geographical atlas
        </p>
        <h1 className="mt-2 font-serif text-4xl text-ink sm:text-5xl">
          43 barangays of Sariaya
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-coconut">
          Six urban poblacion barangays and thirty-seven rural communities from
          the Mount Banahaw foothills to Tayabas Bay. Each profile adds the
          2015–2020 census change, household counts, a PhilAtlas elevation and
          reference point, neighboring places, and schools, halls, and resorts
          drawn from OpenStreetMap and the notes already on this site. Land
          area still follows the municipal table. Livelihood lines stay at the
          zone level, because crop lists are not published barangay by barangay.
          Place photographs appear only when the licensed file names that
          barangay. Unnamed coast or mountain pictures stay in the town gallery,
          not as barangay portraits.
        </p>
        <p className="mt-3 text-sm text-muted">
          Profile snapshot: {townProfile.population2024.toLocaleString()} people
          (2024 census) · {townProfile.demonym} · ZIP {townProfile.zip}
        </p>
        </div>
      </FadeIn>

      <div id="map" className="mt-10">
        <BarangayAtlasMapLoader />
      </div>

      <div id="compare" className="mt-10">
        <BarangayCompare />
      </div>

      <div id="explorer" className="mt-10">
        <BarangayExplorer />
      </div>

      <RelatedLinks
        links={[
          { href: "/heritage", label: "Poblacion heritage walk", detail: "Heritage" },
          { href: "/history", label: "Town chronology", detail: "History" },
          { href: "/explore", label: "Coast, mountain, and itineraries", detail: "Visit" },
          { href: "/community", label: "Hotlines and fares", detail: "Community" },
        ]}
      />
    </div>
  );
}
