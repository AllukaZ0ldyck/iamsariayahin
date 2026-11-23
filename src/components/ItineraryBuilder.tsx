"use client";

import { useState } from "react";
import { buildItinerary, vibeOptions } from "@/lib/itinerary";
import type { ItineraryVibe } from "@/types/content";
import { Clock3 } from "lucide-react";

export function ItineraryBuilder() {
  const [vibe, setVibe] = useState<ItineraryVibe>("heritage-food");
  const plan = buildItinerary(vibe);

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
                <p className="font-semibold text-ink">{stop.title}</p>
                <p className="mt-1 text-sm text-muted">{stop.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
