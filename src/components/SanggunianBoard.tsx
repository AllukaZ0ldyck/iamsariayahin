"use client";

import { useState } from "react";
import { sbMembers } from "@/data/legislation";

export function SanggunianBoard() {
  const [activeId, setActiveId] = useState(sbMembers[0]?.id ?? "");
  const active = sbMembers.find((member) => member.id === activeId) ?? sbMembers[0];

  return (
    <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
      <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
        {sbMembers.map((member) => (
          <li key={member.id}>
            <button
              type="button"
              onClick={() => setActiveId(member.id)}
              className={`w-full rounded-2xl border px-4 py-3 text-left ${
                active?.id === member.id
                  ? "border-ink bg-ink text-white"
                  : "border-hairline bg-white/80 hover:border-terracotta"
              }`}
            >
              <span className="block text-sm font-semibold">{member.name}</span>
              <span className="mt-1 block text-xs opacity-70">{member.role}</span>
            </button>
          </li>
        ))}
      </ul>
      {active ? (
        <article className="glass-card p-5">
          <p className="section-index">Committee desk</p>
          <h3 className="mt-2 text-2xl text-ink">{active.name}</h3>
          <p className="mt-1 text-sm text-muted">{active.role}</p>
          <ul className="mt-4 space-y-2">
            {active.committees.map((committee) => (
              <li
                key={committee}
                className="rounded-xl bg-parchment-deep px-3 py-2 text-sm text-coconut"
              >
                {committee}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-muted">
            Committee assignments follow the municipal Sangguniang Bayan page
            snapshot. Confirm the sitting list with the secretariat.
          </p>
        </article>
      ) : null}
    </div>
  );
}
