"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { buildItinerary, vibeOptions } from "@/lib/itinerary";
import type { ItineraryVibe } from "@/types/content";
import { Clock3 } from "lucide-react";

export function ItineraryBuilder() {
  const [vibe, setVibe] = useState<ItineraryVibe>("heritage-food");
  const [hours, setHours] = useState<"half" | "full">("full");
  const [start, setStart] = useState<"lucena" | "poblacion">("poblacion");
  const [rain, setRain] = useState(false);
  const plan = useMemo(
    () => buildItinerary({ vibe, hours, start, rain }),
    [vibe, hours, start, rain],
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-3">
        {vibeOptions.map((option) => (
          <button
            key={option.vibe}
            type="button"
            onClick={() => setVibe(option.vibe)}
            className={`rounded-2xl border p-4 text-left transition ${
              vibe === option.vibe
                ? "border-terracotta bg-terracotta/10 shadow-sm"
                : "border-coconut/10 bg-card hover:border-coconut/25"
            }`}
          >
            <p className="font-serif text-lg text-ink">{option.label}</p>
            <p className="mt-1 text-sm text-muted">{option.description}</p>
          </button>
        ))}
      </div>

      <div className="glass-card grid gap-4 p-4 sm:grid-cols-3">
        <label className="text-sm">
          Hours
          <select
            value={hours}
            onChange={(event) => setHours(event.target.value as "half" | "full")}
            className="mt-1 w-full rounded-full border border-hairline bg-white px-3 py-2 text-base"
          >
            <option value="full">Full day</option>
            <option value="half">Half day</option>
          </select>
        </label>
        <label className="text-sm">
          Start
          <select
            value={start}
            onChange={(event) =>
              setStart(event.target.value as "lucena" | "poblacion")
            }
            className="mt-1 w-full rounded-full border border-hairline bg-white px-3 py-2 text-base"
          >
            <option value="poblacion">Already in poblacion</option>
            <option value="lucena">Lucena Grand Terminal</option>
          </select>
        </label>
        <label className="flex items-end gap-2 text-sm">
          <input
            type="checkbox"
            checked={rain}
            onChange={(event) => setRain(event.target.checked)}
          />
          Include a rain swap
        </label>
      </div>

      <div className="rounded-2xl border border-coconut/10 bg-card p-5 shadow-sm">
        <p className="text-xs font-semibold tracking-wider text-terracotta uppercase">
          Your Sariaya day-trip
        </p>
        <h3 className="mt-1 font-serif text-2xl text-ink">{plan.label}</h3>
        <p className="mt-2 text-sm text-coconut">{plan.blurb}</p>

        <ol className="mt-6 space-y-4">
          {plan.stops.map((stop) => (
            <li key={`${stop.time}-${stop.title}`} className="flex gap-4">
              <div className="flex w-24 shrink-0 flex-col items-start">
                <span className="inline-flex items-center gap-1 rounded-full bg-banahaw px-2 py-0.5 text-xs font-semibold text-parchment">
                  <Clock3 className="h-3 w-3" aria-hidden />
                  {stop.time}
                </span>
              </div>
              <div className="border-l border-coconut/15 pl-4">
                {stop.href ? (
                  <Link
                    href={stop.href}
                    className="font-semibold text-ink hover:text-terracotta"
                  >
                    {stop.title}
                  </Link>
                ) : (
                  <p className="font-semibold text-ink">{stop.title}</p>
                )}
                {stop.location ? (
                  <p className="mt-1 text-xs text-muted">{stop.location}</p>
                ) : null}
                <p className="mt-1 text-sm text-muted">{stop.detail}</p>
                {stop.href || stop.links?.length ? (
                  <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm">
                    {stop.href ? (
                      <Link
                        href={stop.href}
                        className="font-semibold text-terracotta hover:underline"
                      >
                        {stop.hrefLabel ?? "Open this stop"}
                      </Link>
                    ) : null}
                    {stop.links?.map((link) => (
                      <Link
                        key={link.href + link.label}
                        href={link.href}
                        className="text-terracotta hover:underline"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
