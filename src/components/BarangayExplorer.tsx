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
import { BarangayPhoto } from "@/components/BarangayPhoto";
import { barangayPortrait, zoneAtlasLabel } from "@/lib/barangayMedia";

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
      .filter((b) => {
        if (!q) return true;
        const haystack = [
          b.name,
          b.slug,
          b.summary,
          b.livelihood,
          ...b.landmarks,
          ...b.places.map((place) => place.name),
          ...b.neighbors.map((neighbor) => neighbor.name),
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      })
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
            placeholder="Search a barangay, school, or landmark…"
            className="w-full rounded-full border border-coconut/15 bg-card py-2.5 pr-4 pl-10 text-base outline-none ring-terracotta/40 focus:ring-2"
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
          const featured =
            b.places.find((place) =>
              ["School", "Civic", "Health", "Market", "Lodging"].includes(
                place.kind,
              ),
            ) ?? b.places[0];
          const portrait = barangayPortrait(b);
          return (
            <Link
              key={b.slug}
              href={`/barangays/${b.slug}`}
              className="overflow-hidden rounded-2xl border border-coconut/10 bg-card shadow-sm transition hover:border-terracotta/40 hover:shadow-md"
            >
              {portrait ? (
                <BarangayPhoto photo={portrait} compact />
              ) : (
                <div className={`barangay-plate atlas-plate mx-3 mt-3 zone-${b.zone}`}>
                  <p className="font-mono-metric text-[10px] tracking-[0.14em] text-terracotta uppercase">
                    {zoneAtlasLabel(b.zone)}
                  </p>
                  <p className="mt-1 font-mono-metric text-sm text-ink">
                    {b.coordinates.lat.toFixed(3)}°N, {b.coordinates.lng.toFixed(3)}°E
                  </p>
                  <p className="mt-1 font-mono-metric text-sm text-ink">
                    {b.elevationM.toFixed(0)} m · {b.landAreaHa.toLocaleString()} ha
                  </p>
                </div>
              )}
              <div className="p-4">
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
                    <dt>Elevation</dt>
                    <dd className="text-sm font-semibold text-ink">
                      {b.elevationM.toFixed(0)} m
                    </dd>
                  </div>
                  <div>
                    <dt>Since 2015</dt>
                    <dd className="text-sm font-semibold text-ink">
                      {b.populationChangePct > 0 ? "+" : ""}
                      {b.populationChangePct.toFixed(1)}%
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
                  {featured?.name ?? b.livelihood}
                </p>
                {distance ? (
                  <p className="mt-3 text-xs text-muted">
                    ~{distance.label} from the church (straight line)
                  </p>
                ) : null}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
