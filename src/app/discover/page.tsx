import type { Metadata } from "next";
import { FadeIn } from "@/components/FadeIn";
import { SectionIndex } from "@/components/SectionIndex";
import { PhotoGallery } from "@/components/PhotoGallery";
import { SariayaQuiz } from "@/components/SariayaQuiz";
import { BarangayCompare } from "@/components/BarangayCompare";
import { ClimateChart } from "@/components/ClimateChart";
import { PopulationTimeline } from "@/components/PopulationTimeline";
import { NameOrigins } from "@/components/NameOrigins";
import { townFacts } from "@/data/civic";
import { RelatedLinks } from "@/components/internal/RelatedLinks";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Discover Sariaya",
  description:
    "Photo gallery, town quiz, barangay compare, census timeline, and climate sketch for Sariaya, Quezon.",
};

export default function DiscoverPage() {
  return (
    <div className="editorial-page section-shell section-discover mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <FadeIn>
        <div className="section-masthead">
        <SectionIndex index="06" label="Discover" />
        <p className="mt-2 font-mono-metric text-[11px] tracking-[0.14em] text-muted uppercase">
          Educational and photographic experience
        </p>
        <h1 className="mt-2 font-serif text-4xl text-ink sm:text-5xl">
          Look closer at Sariaya
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-coconut">
          Licensed photographs, a short quiz, a barangay comparison, and the
          public census and rainfall series. Town elevation is listed at{" "}
          {townFacts.elevationTownM} m; the municipal high point reaches about{" "}
          {townFacts.highestElevationM.toLocaleString()} m.
        </p>
        </div>
      </FadeIn>

      <section id="gallery" className="mt-10">
        <h2 className="font-serif text-3xl text-ink">Photo gallery</h2>
        <p className="mt-2 text-sm text-muted">
          Filter by heritage, coast, food, or barangay. Open a picture for the
          full-screen view, then use the filmstrip or arrow keys. Gallery files
          are contemporary photographs and modern documentation. Photographer
          credits and licenses stay on each picture. No archival photograph or
          historical document scan is currently on file.
        </p>
        <div className="mt-6">
          <PhotoGallery />
        </div>
      </section>

      <section id="quiz" className="mt-14 grid gap-6 lg:grid-cols-2">
        <SariayaQuiz />
        <NameOrigins />
      </section>

      <section className="mt-14">
        <BarangayCompare />
      </section>

      <section id="census" className="mt-14 grid gap-6 lg:grid-cols-2">
        <PopulationTimeline />
        <ClimateChart />
      </section>

      <p className="mt-10 text-sm">
        <Link href="/history" className="font-semibold text-terracotta hover:underline">
          Read the town chronology →
        </Link>
      </p>
      <RelatedLinks
        links={[
          { href: "/history", label: "History of Sariaya", detail: "Chronology" },
          { href: "/heritage", label: "Heritage walk", detail: "Houses" },
          { href: "/barangays", label: "Barangay atlas", detail: "Communities" },
          { href: "/culture", label: "Agawan and food", detail: "Culture" },
        ]}
      />
    </div>
  );
}
