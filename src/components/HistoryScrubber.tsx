"use client";

import { useMemo, useState } from "react";
import { historyEvents } from "@/data/history";

export function HistoryScrubber() {
  const [index, setIndex] = useState(0);
  const event = historyEvents[index];
  const max = historyEvents.length - 1;

  const progress = useMemo(
    () => (max === 0 ? 100 : (index / max) * 100),
    [index, max],
  );

  return (
    <div className="editorial-panel">
      <div className="border-b border-hairline px-4 py-3 sm:px-5">
        <p className="section-index">02 / CHRONOLOGY</p>
        <h2 className="mt-1 font-serif text-2xl text-ink sm:text-3xl">
          History scrubber
        </h2>
        <p className="mt-1 text-sm text-muted">
          Drag or step through Sariaya’s documented centuries—from Castañas to
          Agawan.
        </p>
      </div>

      <div className="px-4 py-6 sm:px-5">
        <div className="flex items-end justify-between gap-4">
          <p className="font-mono-metric text-4xl text-terracotta sm:text-5xl">
            {event.year}
          </p>
          <p className="font-mono-metric text-xs text-muted">
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(historyEvents.length).padStart(2, "0")}
          </p>
        </div>
        <h3 className="mt-3 font-serif text-2xl text-ink">{event.title}</h3>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-coconut">
          {event.body}
        </p>

        <div className="mt-8">
          <label className="sr-only" htmlFor="history-scrub">
            Scrub timeline
          </label>
          <input
            id="history-scrub"
            type="range"
            min={0}
            max={max}
            step={1}
            value={index}
            onChange={(e) => setIndex(Number(e.target.value))}
            className="h-1.5 w-full cursor-pointer appearance-none rounded-sm bg-parchment-deep accent-terracotta"
            style={{
              background: `linear-gradient(to right, #C4622D ${progress}%, #EBE3D4 ${progress}%)`,
            }}
          />
          <div className="mt-3 flex justify-between gap-1 overflow-x-auto">
            {historyEvents.map((h, i) => (
              <button
                key={h.id}
                type="button"
                onClick={() => setIndex(i)}
                className={`shrink-0 px-1 text-left font-mono-metric text-[10px] transition ${
                  i === index ? "text-terracotta" : "text-muted hover:text-ink"
                }`}
              >
                {h.year}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 flex gap-2">
          <button
            type="button"
            disabled={index === 0}
            onClick={() => setIndex((v) => Math.max(0, v - 1))}
            className="rounded-sm border border-hairline px-3 py-1.5 text-sm text-coconut disabled:opacity-40"
          >
            Previous
          </button>
          <button
            type="button"
            disabled={index === max}
            onClick={() => setIndex((v) => Math.min(max, v + 1))}
            className="rounded-sm border border-hairline bg-banahaw px-3 py-1.5 text-sm text-parchment disabled:opacity-40"
          >
            Next era
          </button>
        </div>
      </div>
    </div>
  );
}
