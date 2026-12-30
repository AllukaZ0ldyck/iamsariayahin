"use client";

import { useState } from "react";
import { certifiedCopySteps, sanggunianOffice } from "@/data/legislation";

export function CertifiedCopyDesk() {
  const [done, setDone] = useState<number[]>([]);

  function toggle(step: number) {
    setDone((current) =>
      current.includes(step)
        ? current.filter((item) => item !== step)
        : [...current, step],
    );
  }

  return (
    <div className="glass-card p-5">
      <p className="section-index">Citizen charter</p>
      <h3 className="mt-2 text-2xl text-ink">Certified copy desk</h3>
      <p className="mt-2 text-sm text-coconut">
        Request certified copies of ordinances and resolutions from{" "}
        {sanggunianOffice.name}. Secretary: {sanggunianOffice.secretary}. Phone{" "}
        {sanggunianOffice.phone}. Tick each step as you go.
      </p>
      <ol className="mt-4 space-y-2">
        {certifiedCopySteps.map((item) => {
          const checked = done.includes(item.step);
          return (
            <li key={item.step}>
              <button
                type="button"
                onClick={() => toggle(item.step)}
                className={`w-full rounded-2xl border px-4 py-3 text-left ${
                  checked
                    ? "border-banahaw bg-banahaw/10"
                    : "border-hairline bg-white/80"
                }`}
              >
                <span className="font-mono-metric text-[10px] text-terracotta">
                  Step {item.step} · {item.time}
                </span>
                <span className="mt-1 block text-sm font-semibold text-ink">
                  {item.action}
                </span>
                <span className="mt-1 block text-xs text-muted">
                  {item.actor} · {item.staff}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <p className="mt-3 text-xs text-muted">
        {done.length} of {certifiedCopySteps.length} steps marked. Total charter
        time listed: 21 minutes.
      </p>
    </div>
  );
}
