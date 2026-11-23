import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  allBarangaySlugs,
  distanceFromTownProper,
  getBarangay,
  zoneLabels,
} from "@/data/barangays";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return allBarangaySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const barangay = getBarangay(slug);
  if (!barangay) return { title: "Barangay" };
  return {
    title: barangay.name,
    description: `${barangay.name} — ${zoneLabels[barangay.zone]} barangay of Sariaya, Quezon.`,
  };
}

export default async function BarangayDetailPage({ params }: Props) {
  const { slug } = await params;
  const barangay = getBarangay(slug);
  if (!barangay) notFound();

  const distance = distanceFromTownProper(barangay.slug);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link
        href="/barangays"
        className="text-sm font-semibold text-terracotta hover:underline"
      >
        ← All barangays
      </Link>
      <p className="mt-6 text-xs font-semibold tracking-wide text-banahaw uppercase">
        {zoneLabels[barangay.zone]} · {barangay.classification}
      </p>
      <h1 className="mt-2 font-serif text-4xl text-ink">{barangay.name}</h1>

      <dl className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-coconut/10 bg-card p-4">
          <dt className="text-xs text-muted uppercase">Population (2020)</dt>
          <dd className="mt-1 font-serif text-2xl text-ink">
            {barangay.population2020.toLocaleString()}
          </dd>
        </div>
        <div className="rounded-2xl border border-coconut/10 bg-card p-4">
          <dt className="text-xs text-muted uppercase">Land area</dt>
          <dd className="mt-1 font-serif text-2xl text-ink">
            {barangay.landAreaHa.toLocaleString()} ha
          </dd>
        </div>
        <div className="rounded-2xl border border-coconut/10 bg-card p-4">
          <dt className="text-xs text-muted uppercase">From town proper</dt>
          <dd className="mt-1 font-serif text-2xl text-ink">
            {distance?.label ?? "—"}
          </dd>
        </div>
      </dl>

      {distance ? (
        <p className="mt-3 text-xs text-muted">{distance.note}</p>
      ) : null}

      <section className="mt-10 space-y-4">
        <h2 className="font-serif text-2xl text-ink">Livelihood profile</h2>
        <p className="text-coconut">{barangay.livelihood}</p>
        {barangay.notes ? (
          <p className="rounded-xl bg-parchment-deep px-4 py-3 text-sm text-muted">
            {barangay.notes}
          </p>
        ) : null}
      </section>

      <section className="mt-8">
        <h2 className="font-serif text-2xl text-ink">Landmarks</h2>
        {barangay.landmarks.length > 0 ? (
          <ul className="mt-3 list-disc space-y-1 pl-5 text-coconut">
            {barangay.landmarks.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-sm text-muted">
            No separately sourced landmark listed yet for this barangay.
          </p>
        )}
      </section>

      <section className="mt-8">
        <h2 className="font-serif text-xl text-ink">Sources</h2>
        <ul className="mt-2 space-y-1 text-sm">
          {barangay.sources.map((s) => (
            <li key={s.url}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-terracotta hover:underline"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
