"use client";

import { useState } from "react";
import { townProfile } from "@/data/heritage";

export function NameOrigins() {
  const [index, setIndex] = useState(0);
  const origin = townProfile.nameOrigins[index];

  return (
    <div className="editorial-panel p-5">
      <p className="section-index">Name stories</p>
      <h2 className="mt-1 font-serif text-2xl text-ink">Why Sariaya?</h2>
      <div className="mt-4 flex gap-2">
        {townProfile.nameOrigins.map((item, itemIndex) => (
          <button
            key={item.title}
            type="button"
            onClick={() => setIndex(itemIndex)}
            className={`rounded-sm px-3 py-1.5 text-sm ${
              index === itemIndex
                ? "bg-terracotta text-white"
                : "border border-hairline bg-card text-coconut"
            }`}
          >
            {item.title}
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm leading-relaxed text-coconut">{origin.text}</p>
    </div>
  );
}
