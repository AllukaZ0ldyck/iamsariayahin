"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import {
  barangays,
  distanceFromTownProper,
  zoneDisclaimer,
  zoneLabels,
} from "@/data/barangays";
import type { BarangayZone } from "@/types/content";

const zones: Array<BarangayZone | "all"> = [
  "all",
  "poblacion",
  "upland",
  "plains",
  "coastal",
];

export function BarangayExplorer() {
  const [query, setQuery] = useState("");
  const [zone, setZone] = useState<BarangayZone | "all">("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return barangays
      .filter((b) => (zone === "all" ? true : b.zone === zone))
      .filter((b) =>
        q
          ? b.name.toLowerCase().includes(q) || b.slug.includes(q)
          : true,
      )
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [query, zone]);

  return (
    <div className="space-y-6">
      <p className="rounded-xl border border-coconut/10 bg-parchment-deep/60 px-4 py-3 text-sm text-muted">
        {zoneDisclaimer}
      </p>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="relative flex-1">
          <span className="sr-only">Search barangays</span>
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by barangay name…"
            className="w-full rounded-full border border-coconut/15 bg-card py-2.5 pr-4 pl-10 text-sm outline-none ring-terracotta/40 focus:ring-2"
          />
        </label>
      </div>

      <div className="flex flex-wrap gap-2">
        {zones.map((z) => (
          <button
            key={z}
            type="button"
            onClick={() => setZone(z)}
            className={`rounded-full px-3 py-1.5 text-sm transition ${
              zone === z
                ? "bg-banahaw text-parchment"
                : "bg-card text-coconut ring-1 ring-coconut/15 hover:bg-parchment-deep"
            }`}
          >
            {z === "all" ? "All 43" : zoneLabels[z]}
          </button>
        ))}
      </div>

      <p className="text-sm text-muted">
        Showing {filtered.length}{" "}
        {filtered.length === 1 ? "barangay" : "barangays"}
      </p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((b) => {
          const distance = distanceFromTownProper(b.slug);
          return (
            <Link
              key={b.slug}
              href={`/barangays/${b.slug}`}
              className="rounded-2xl border border-coconut/10 bg-card p-4 shadow-sm transition hover:border-terracotta/40 hover:shadow-md"
            >
              <p className="text-xs font-semibold tracking-wide text-terracotta uppercase">
                {zoneLabels[b.zone]}
              </p>
              <h3 className="mt-1 font-serif text-xl text-ink">{b.name}</h3>
              <dl className="mt-3 grid grid-cols-2 gap-2 text-xs text-muted">
                <div>
                  <dt>Population (2020)</dt>
                  <dd className="text-sm font-semibold text-ink">
                    {b.population2020.toLocaleString()}
                  </dd>
                </div>
                <div>
                  <dt>Land area</dt>
                  <dd className="text-sm font-semibold text-ink">
                    {b.landAreaHa.toLocaleString()} ha
                  </dd>
                </div>
              </dl>
              <p className="mt-3 line-clamp-2 text-sm text-coconut">
                {b.livelihood}
              </p>
              {distance ? (
                <p className="mt-3 text-xs text-muted">
                  ~{distance.label} from town proper (crow flies)
                </p>
              ) : null}
              {b.landmarks.length > 0 ? (
                <p className="mt-2 text-xs text-banahaw">
                  {b.landmarks[0]}
                </p>
              ) : null}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
