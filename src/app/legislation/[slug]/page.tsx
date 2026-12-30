import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MeasureDetail } from "@/components/MeasureDetail";
import {
  allMeasureSlugs,
  getMeasure,
} from "@/data/legislation";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return allMeasureSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const measure = getMeasure(slug);
  if (!measure) return { title: "Legislative record" };
  return {
    title: measure.number
      ? `${measure.number} · ${measure.shortTitle}`
      : measure.shortTitle,
    description: measure.summary.slice(0, 180),
  };
}

export default async function LegislationDetailPage({ params }: Props) {
  const { slug } = await params;
  const measure = getMeasure(slug);
  if (!measure) notFound();

  return (
    <div className="editorial-page section-shell section-legislation mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <MeasureDetail measure={measure} />
    </div>
  );
}
