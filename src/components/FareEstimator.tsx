"use client";

import { useMemo, useState } from "react";
import {
  fareEstimatorDisclaimer,
  farePlaces,
  fareSegments,
} from "@/data/fares";
import { ArrowRightLeft } from "lucide-react";

function findPath(from: string, to: string) {
  if (from === to) return [];

  const direct = fareSegments.find((s) => s.from === from && s.to === to);
  if (direct) return [direct];

  // One-hop via poblacion or public market when useful
  const hubs = ["poblacion", "public-market"];
  for (const hub of hubs) {
    if (hub === from || hub === to) continue;
    const a = fareSegments.find((s) => s.from === from && s.to === hub);
    const b = fareSegments.find((s) => s.from === hub && s.to === to);
    if (a && b) return [a, b];
  }

  return null;
}

export function FareEstimator() {
  const [origin, setOrigin] = useState("lucena-grand");
  const [destination, setDestination] = useState("poblacion");

  const path = useMemo(
    () => findPath(origin, destination),
    [origin, destination],
  );

  const totals = useMemo(() => {
    if (!path || path.length === 0) return null;
    return {
      min: path.reduce((sum, s) => sum + s.minPhp, 0),
      max: path.reduce((sum, s) => sum + s.maxPhp, 0),
    };
  }, [path]);

  function swap() {
    setOrigin(destination);
    setDestination(origin);
  }

  const originLabel = farePlaces.find((p) => p.id === origin)?.label;
  const destLabel = farePlaces.find((p) => p.id === destination)?.label;

  return (
    <div className="editorial-panel">
      <div className="border-b border-hairline px-4 py-3 sm:px-5">
        <p className="section-index">04 / COMMUTE</p>
        <h2 className="mt-1 font-serif text-2xl text-ink">Fare estimator</h2>
        <p className="mt-1 text-sm text-muted">
          Combine jeepney and tricycle segments for a sample trip.
        </p>
      </div>

      <div className="space-y-4 px-4 py-5 sm:px-5">
        <p className="rounded-sm border border-dashed border-terracotta/40 bg-parchment-deep/50 px-3 py-2 text-xs text-coconut">
          {fareEstimatorDisclaimer}
        </p>

        <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
          <label className="block text-sm">
            <span className="mb-1 block text-xs tracking-wide text-muted uppercase">
              Origin
            </span>
            <select
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              className="w-full rounded-sm border border-hairline bg-card px-3 py-2 text-base outline-none ring-terracotta/30 focus:ring-2"
            >
              {farePlaces.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={swap}
            className="mx-auto flex h-10 w-10 items-center justify-center rounded-sm border border-hairline text-coconut hover:bg-parchment-deep"
            aria-label="Swap origin and destination"
          >
            <ArrowRightLeft className="h-4 w-4" />
          </button>

          <label className="block text-sm">
            <span className="mb-1 block text-xs tracking-wide text-muted uppercase">
              Destination
            </span>
            <select
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full rounded-sm border border-hairline bg-card px-3 py-2 text-base outline-none ring-terracotta/30 focus:ring-2"
            >
              {farePlaces.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        {origin === destination ? (
          <p className="text-sm text-muted">Choose two different places.</p>
        ) : path === null ? (
          <p className="text-sm text-muted">
            No estimated route between {originLabel} and {destLabel} in this
            matrix yet. Try routing via Poblacion.
          </p>
        ) : (
          <div className="space-y-3">
            <ol className="divide-y divide-hairline border border-hairline">
              {path.map((seg, i) => {
                const from = farePlaces.find((p) => p.id === seg.from)?.label;
                const to = farePlaces.find((p) => p.id === seg.to)?.label;
                return (
                  <li key={`${seg.from}-${seg.to}-${i}`} className="px-3 py-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-ink">
                        {from} → {to}
                      </p>
                      <p className="font-mono-metric text-sm text-terracotta">
                        ₱{seg.minPhp}–₱{seg.maxPhp}
                      </p>
                    </div>
                    <p className="mt-1 font-mono-metric text-[10px] tracking-wide text-muted uppercase">
                      {seg.mode} · 2025 estimate
                    </p>
                    {seg.note ? (
                      <p className="mt-1 text-xs text-muted">{seg.note}</p>
                    ) : null}
                  </li>
                );
              })}
            </ol>

            {totals ? (
              <div className="flex flex-wrap items-end justify-between gap-3 border border-hairline bg-banahaw/5 px-4 py-3">
                <div>
                  <p className="text-xs tracking-wide text-muted uppercase">
                    Estimated total
                  </p>
                  <p className="font-mono-metric text-2xl text-banahaw">
                    ₱{totals.min}–₱{totals.max}
                  </p>
                </div>
                <p className="max-w-xs text-right text-xs text-muted">
                  {path.length} segment{path.length === 1 ? "" : "s"} · confirm
                  on board
                </p>
              </div>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
