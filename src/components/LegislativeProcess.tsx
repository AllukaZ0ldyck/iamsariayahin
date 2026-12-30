"use client";

import { useState } from "react";
import { legislativeProcess } from "@/data/legislation";

export function LegislativeProcess() {
  const [index, setIndex] = useState(0);
  const step = legislativeProcess[index];

  return (
    <div className="glass-card p-5">
      <div className="flex flex-wrap gap-2">
        {legislativeProcess.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setIndex(i)}
            className={`scene-chip ${index === i ? "is-active" : ""}`}
          >
            {String(i + 1).padStart(2, "0")} {item.title}
          </button>
        ))}
      </div>
      <p className="section-index mt-5">
        Step {index + 1} of {legislativeProcess.length}
      </p>
      <h3 className="mt-2 text-2xl text-ink">{step.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-coconut">{step.body}</p>
      <div className="mt-5 flex gap-2">
        <button
          type="button"
          className="btn-pill btn-pill-ghost"
          onClick={() =>
            setIndex((value) =>
              value === 0 ? legislativeProcess.length - 1 : value - 1,
            )
          }
        >
          Previous
        </button>
        <button
          type="button"
          className="btn-pill btn-pill-primary"
          onClick={() =>
            setIndex((value) => (value + 1) % legislativeProcess.length)
          }
        >
          Next step
        </button>
      </div>
    </div>
  );
}
