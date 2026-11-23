import type { Metadata } from "next";
import { BarangayExplorer } from "@/components/BarangayExplorer";
import { FadeIn } from "@/components/FadeIn";
import { townProfile } from "@/data/heritage";

export const metadata: Metadata = {
  title: "Barangay & Geography Explorer",
  description:
    "Searchable directory of all 43 barangays of Sariaya, Quezon—filter by poblacion, upland, plains, or coastal zones.",
};

export default function BarangaysPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <FadeIn>
        <p className="text-sm font-semibold tracking-[0.18em] text-terracotta uppercase">
          Interactive Barangay Explorer
        </p>
        <h1 className="mt-2 font-serif text-4xl text-ink sm:text-5xl">
          43 barangays of Sariaya
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-coconut">
          Six urban poblacion barangays and thirty-seven rural communities from
          the Mount Banahaw foothills to Tayabas Bay. Population figures use the
          2020 census; land areas follow the municipal / Wikipedia barangay
          table. Economy tags stay at municipal-zone level—coconut, farms,
          fishing, and eco-tourism—without inventing unverified per-barangay crop
          lists.
        </p>
        <p className="mt-3 text-sm text-muted">
          Profile snapshot: {townProfile.population2024.toLocaleString()} people
          (2024 census) · {townProfile.demonym} · ZIP {townProfile.zip}
        </p>
      </FadeIn>

      <div className="mt-10">
        <BarangayExplorer />
      </div>
    </div>
  );
}
