"use client";

import { useState } from "react";
import { delicacies } from "@/data/festivals";
import { SiteImage } from "@/components/SiteImage";

export function DelicacyExplorer() {
  const [id, setId] = useState(delicacies[0].id);
  const item = delicacies.find((entry) => entry.id === id) ?? delicacies[0];

  return (
    <div className="grid gap-4 lg:grid-cols-[220px_1fr]">
      <div className="flex flex-col gap-2">
        {delicacies.map((entry) => (
          <button
            key={entry.id}
            type="button"
            onClick={() => setId(entry.id)}
            className={`rounded-sm border px-3 py-2 text-left text-sm ${
              id === entry.id
                ? "border-terracotta bg-terracotta/10 text-ink"
                : "border-hairline bg-card text-coconut"
            }`}
          >
            {entry.name}
          </button>
        ))}
      </div>
      <article className="editorial-panel overflow-hidden p-0">
        {item.image ? (
          <SiteImage
            src={item.image.src}
            alt={item.image.alt}
            className="aspect-[16/9] w-full object-cover"
          />
        ) : null}
        <div className="p-5">
        <h3 className="font-serif text-2xl text-ink">{item.name}</h3>
        <p className="mt-3 text-sm leading-relaxed text-coconut">{item.summary}</p>
        <p className="mt-4 bg-parchment-deep px-3 py-2 text-sm text-muted">
          <span className="font-semibold text-banahaw">Where to look: </span>
          {item.whereToFind}
        </p>
        {item.note ? (
          <p className="mt-2 text-xs font-semibold text-terracotta">{item.note}</p>
        ) : null}
        {item.image ? (
          <p className="mt-3 text-xs text-muted">
            Photo: {item.image.credit} · {item.image.license}
          </p>
        ) : null}
        </div>
      </article>
    </div>
  );
}
