"use client";

import { useState } from "react";
import { tourismZones } from "@/data/civic";

export function TourismZones() {
  const [id, setId] = useState(tourismZones[0].id);
  const zone = tourismZones.find((item) => item.id === id) ?? tourismZones[0];

  return (
    <div className="editorial-panel overflow-hidden">
      <div className="flex flex-wrap gap-0 border-b border-hairline">
        {tourismZones.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setId(item.id)}
            className={`flex-1 px-4 py-3 text-left ${
              id === item.id ? "bg-banahaw text-parchment" : "bg-card text-coconut"
            }`}
          >
            <span className="block font-serif text-lg">{item.name}</span>
            <span className="text-xs opacity-80">{item.meaning}</span>
          </button>
        ))}
      </div>
      <div className="p-5">
        <p className="text-sm leading-relaxed text-coconut">{zone.body}</p>
      </div>
    </div>
  );
}
