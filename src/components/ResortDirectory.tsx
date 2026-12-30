"use client";

import { useMemo, useState } from "react";
import { resorts } from "@/data/tourism";
import { MapPin, Phone, Waves } from "lucide-react";
import Link from "next/link";
import { barangaySlugForResort } from "@/lib/placeGraph";

const tagFilters = [
  { id: "all", label: "All resorts" },
  { id: "day-tour", label: "Day tour" },
  { id: "overnight", label: "Overnight" },
  { id: "pool", label: "With pool" },
] as const;

function toTelHref(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("63")) return `tel:+${digits}`;
  if (digits.startsWith("0")) return `tel:+63${digits.slice(1)}`;
  return `tel:+${digits}`;
}

export function ResortDirectory() {
  const [tag, setTag] = useState<(typeof tagFilters)[number]["id"]>("all");
  const [barangay, setBarangay] = useState("all");

  const barangays = useMemo(
    () =>
      Array.from(new Set(resorts.map((r) => r.barangay))).sort((a, b) =>
        a.localeCompare(b),
      ),
    [],
  );

  const filtered = useMemo(() => {
    return resorts.filter((r) => {
      const tagOk = tag === "all" ? true : r.tags.includes(tag);
      const brgyOk = barangay === "all" ? true : r.barangay === barangay;
      return tagOk && brgyOk;
    });
  }, [tag, barangay]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {tagFilters.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTag(t.id)}
            className={`rounded-full px-3 py-1.5 text-sm ${
              tag === t.id
                ? "bg-banahaw text-parchment"
                : "bg-card text-coconut ring-1 ring-coconut/15"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <label className="block max-w-xs text-sm">
        <span className="mb-1 block text-muted">Barangay / area</span>
        <select
          value={barangay}
          onChange={(e) => setBarangay(e.target.value)}
          className="w-full rounded-xl border border-coconut/15 bg-card px-3 py-2 text-base outline-none ring-terracotta/40 focus:ring-2"
        >
          <option value="all">All coastal areas</option>
          {barangays.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </label>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((resort) => (
          <article key={resort.id} className="guide-card overflow-hidden">
            <div className="border-b border-hairline bg-parchment-deep/50 px-5 py-3">
              <p className="font-mono-metric text-[10px] tracking-[0.14em] text-banahaw uppercase">
                Travel listing
              </p>
              <h3 className="mt-1 font-serif text-xl text-ink">{resort.name}</h3>
              <p className="mt-1 inline-flex items-center gap-1 text-sm text-muted">
                <MapPin className="h-3.5 w-3.5" aria-hidden />
                {barangaySlugForResort(resort) ? (
                  <Link
                    href={`/barangays/${barangaySlugForResort(resort)}`}
                    className="hover:text-terracotta hover:underline"
                  >
                    {resort.barangay}
                  </Link>
                ) : (
                  resort.barangay
                )}
              </p>
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {resort.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-parchment-deep px-2 py-0.5 text-xs text-coconut"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <Waves className="h-5 w-5 text-banahaw-soft" aria-hidden />
              </div>
              <p className="mt-3 text-sm text-coconut">
                Amenities: {resort.amenities.join(" · ")}
              </p>
              <p className="mt-2 text-sm text-muted">{resort.directions}</p>
              {resort.note ? (
                <p className="mt-2 text-xs text-muted italic">{resort.note}</p>
              ) : null}
              {resort.phone ? (
                <a
                  href={toTelHref(resort.phone)}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-terracotta hover:underline"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden />
                  {resort.phone}
                </a>
              ) : null}
              {resort.sources[0] ? (
                <p className="mt-3 text-[11px] text-muted">
                  Listing source:{" "}
                  <a
                    href={resort.sources[0].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-terracotta hover:underline"
                  >
                    {resort.sources[0].label}
                  </a>
                </p>
              ) : null}
              <p className="mt-3 text-[11px] text-muted">
                No freely licensed photograph names this resort. The card stays
                text-led so a generic shoreline picture is never presented as
                this property.
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
