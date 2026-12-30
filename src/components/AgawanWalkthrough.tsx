"use client";

import { useState } from "react";
import { agawanOverview, agawanTraditions } from "@/data/festivals";

const steps = [
  {
    id: "decorate",
    title: "Dress the houses",
    body: "Before the parade, façades take buntal hats, sitaw curtains, and banana trees on the fences. In 2026 the formal house-decoration contest was cancelled, but simple harvest dressing was still encouraged.",
  },
  {
    id: "procession",
    title: "Procession of San Isidro",
    body: "The feast honors San Isidro Labrador, patron of farmers. The afternoon procession winds through poblacion streets and participating barangays.",
  },
  ...agawanTraditions.map((tradition) => ({
    id: tradition.id,
    title: tradition.name,
    body: tradition.summary,
  })),
];

export function AgawanWalkthrough() {
  const [index, setIndex] = useState(0);
  const step = steps[index];

  return (
    <div className="editorial-panel overflow-hidden">
      <div className="border-b border-hairline px-5 py-4">
        <p className="section-index">Walk the Happy Pandemonium</p>
        <h2 className="mt-1 font-serif text-2xl text-ink">
          Agawan, step by step
        </h2>
        <p className="mt-1 text-sm text-muted">{agawanOverview.summary}</p>
      </div>
      <div className="grid gap-0 lg:grid-cols-[220px_1fr]">
        <ol className="border-b border-hairline lg:border-r lg:border-b-0">
          {steps.map((item, stepIndex) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => setIndex(stepIndex)}
                className={`flex w-full items-center gap-3 px-4 py-3 text-left text-sm ${
                  index === stepIndex
                    ? "bg-terracotta/10 text-ink"
                    : "text-coconut hover:bg-parchment-deep/50"
                }`}
              >
                <span className="font-mono-metric text-xs text-terracotta">
                  {String(stepIndex + 1).padStart(2, "0")}
                </span>
                {item.title}
              </button>
            </li>
          ))}
        </ol>
        <div className="p-5">
          <p className="font-mono-metric text-xs text-muted">
            Step {index + 1} of {steps.length}
          </p>
          <h3 className="mt-2 font-serif text-3xl text-ink">{step.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-coconut">{step.body}</p>
          <div className="mt-6 flex gap-2">
            <button
              type="button"
              disabled={index === 0}
              onClick={() => setIndex((value) => Math.max(0, value - 1))}
              className="rounded-sm border border-hairline px-3 py-2 text-sm disabled:opacity-40"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={index === steps.length - 1}
              onClick={() =>
                setIndex((value) => Math.min(steps.length - 1, value + 1))
              }
              className="rounded-sm bg-banahaw px-3 py-2 text-sm text-parchment disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
