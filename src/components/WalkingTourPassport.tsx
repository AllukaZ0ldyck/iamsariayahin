"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { getRouteStops } from "@/data/heritage";
import { routeStats } from "@/lib/geo";
import {
  HeritageIllustration,
  type IllustrationId,
} from "@/components/illustrations/HeritageBlueprints";
import { Check, RotateCcw } from "lucide-react";
import Link from "next/link";
import { catalogIdForStop } from "@/lib/heritageLinks";

const STORAGE_KEY = "iamsariayahin-walking-passport-v1";
const EMPTY_PASSPORT = "{}";

function subscribePassport(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  return () => window.removeEventListener("storage", onStoreChange);
}

function readPassport() {
  return localStorage.getItem(STORAGE_KEY) ?? EMPTY_PASSPORT;
}

function parsePassport(raw: string): Record<string, boolean> {
  try {
    return JSON.parse(raw) as Record<string, boolean>;
  } catch {
    return {};
  }
}

export function WalkingTourPassport() {
  const stops = useMemo(() => getRouteStops(), []);
  const stats = useMemo(
    () => routeStats(stops.map((s) => s.coordinates)),
    [stops],
  );
  const stored = useSyncExternalStore(
    subscribePassport,
    readPassport,
    () => EMPTY_PASSPORT,
  );
  const [checked, setChecked] = useState<Record<string, boolean> | null>(null);
  const passport = checked ?? parsePassport(stored);
  const [activeId, setActiveId] = useState(stops[0]?.id ?? "");

  useEffect(() => {
    if (checked) localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
  }, [checked]);

  const doneCount = stops.filter((s) => passport[s.id]).length;
  const progressPct = stops.length ? Math.round((doneCount / stops.length) * 100) : 0;
  const active = stops.find((s) => s.id === activeId) ?? stops[0];

  function toggle(id: string) {
    setChecked((prev) => {
      const base = prev ?? parsePassport(stored);
      return { ...base, [id]: !base[id] };
    });
    setActiveId(id);
  }

  function reset() {
    setChecked({});
  }

  const illustrationId = (active?.illustrationId ??
    active?.id) as IllustrationId;

  return (
    <div className="editorial-panel">
      <div className="border-b border-hairline px-4 py-3 sm:px-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="section-index">02 / PASSPORT</p>
            <h2 className="mt-1 font-serif text-2xl text-ink">
              Walking tour passport
            </h2>
            <p className="mt-1 text-sm text-muted">
              Check off stops as you walk. Progress saves in this browser.
            </p>
          </div>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 rounded-sm border border-hairline px-2.5 py-1.5 text-xs text-muted hover:text-ink"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden />
            Reset
          </button>
        </div>

        <div className="mt-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono-metric text-terracotta">
              {doneCount}/{stops.length} stops · {progressPct}%
            </span>
            <span className="font-mono-metric text-muted">
              ~{stats.formattedDistance} · {stats.walkMinutes} min est.
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full rounded-sm bg-parchment-deep">
            <div
              className="h-full rounded-sm bg-banahaw transition-all"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid gap-0 lg:grid-cols-[1fr_1.1fr]">
        <ol className="divide-y divide-hairline border-b border-hairline lg:border-r lg:border-b-0">
          {stops.map((stop, i) => {
            const isOn = Boolean(passport[stop.id]);
            return (
              <li key={stop.id}>
                <button
                  type="button"
                  onClick={() => toggle(stop.id)}
                  className={`flex w-full items-start gap-3 px-4 py-3 text-left transition sm:px-5 ${
                    activeId === stop.id ? "bg-terracotta/8" : "hover:bg-parchment-deep/50"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-sm border ${
                      isOn
                        ? "border-banahaw bg-banahaw text-parchment"
                        : "border-hairline text-muted"
                    }`}
                  >
                    {isOn ? (
                      <Check className="h-3.5 w-3.5" aria-hidden />
                    ) : (
                      <span className="font-mono-metric text-[10px]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    )}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-ink">
                      {stop.shortName}
                    </span>
                    <span className="font-mono-metric text-[10px] text-muted">
                      {stop.coordinates.lat.toFixed(5)}°N,{" "}
                      {stop.coordinates.lng.toFixed(5)}°E
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="px-4 py-4 sm:px-5">
          {active ? (
            <>
              <p className="font-mono-metric text-[10px] tracking-wider text-muted uppercase">
                Blueprint elevation
              </p>
              <h3 className="mt-1 font-serif text-xl text-ink">{active.name}</h3>
              <p className="mt-1 text-xs text-muted">
                {active.year}
                {active.architect ? ` · ${active.architect}` : ""}
              </p>
              <div className="mt-4 border border-hairline">
                <HeritageIllustration id={illustrationId} />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-coconut">
                {active.summary}
              </p>
              {active.visitNote ? (
                <p className="mt-3 border border-dashed border-hairline bg-parchment-deep/40 px-3 py-2 text-xs text-muted">
                  {active.visitNote}
                </p>
              ) : null}
              {catalogIdForStop(active.id) ? (
                <Link
                  href={`/heritage/${catalogIdForStop(active.id)}`}
                  className="mt-3 inline-block text-sm font-semibold text-terracotta hover:underline"
                >
                  Open property profile →
                </Link>
              ) : null}
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
