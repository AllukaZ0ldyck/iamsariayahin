"use client";

import Link from "next/link";
import { useState } from "react";
import { townProfile } from "@/data/heritage";
import { townFacts } from "@/data/civic";
import { catalogStats } from "@/data/legislation";

const stats = [
  {
    id: "population",
    label: "Population 2024",
    value: townProfile.population2024.toLocaleString(),
    detail:
      "2024 census count used across this site. Open Discover for the census timeline.",
    href: "/discover#census",
  },
  {
    id: "barangays",
    label: "Barangays",
    value: String(townProfile.barangayCount),
    detail: "Six poblacion barangays and 37 rural communities. Open the atlas.",
    href: "/barangays",
  },
  {
    id: "church",
    label: "Church fabric",
    value: "1748",
    detail: "Saint Francis of Assisi Parish, completed 1748. Walk the heritage map.",
    href: "/heritage",
  },
  {
    id: "banahaw",
    label: "Banahaw high point",
    value: `${townFacts.highestElevationM.toLocaleString()} m`,
    detail: "Municipal high point on Mount Banahaw. Read eco guidelines before any trek.",
    href: "/explore",
  },
  {
    id: "laws",
    label: "Legislative records",
    value: String(catalogStats().total),
    detail:
      "Ordinances, resolutions, budgets, and executive orders compiled from public sources.",
    href: "/legislation",
  },
];

export function HomePulse() {
  const [active, setActive] = useState(stats[0].id);
  const current = stats.find((item) => item.id === active) ?? stats[0];

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {stats.map((stat) => (
          <button
            key={stat.id}
            type="button"
            onClick={() => setActive(stat.id)}
            className={`glass-card p-5 text-left transition ${
              active === stat.id ? "ring-2 ring-terracotta" : "hover:-translate-y-0.5"
            }`}
          >
            <p className="text-[11px] tracking-[0.16em] text-muted uppercase">
              {stat.label}
            </p>
            <p className="mt-2 font-mono-metric text-3xl text-ink">{stat.value}</p>
          </button>
        ))}
      </div>
      <div className="glass-card mt-3 flex flex-wrap items-center justify-between gap-3 p-4">
        <p className="text-sm text-coconut">{current.detail}</p>
        <Link href={current.href} className="btn-pill btn-pill-primary">
          Open {current.label}
        </Link>
      </div>
      <p className="mt-3 text-xs text-muted">
        Land area is listed as 24,530 ha on the municipal site and Wikipedia,
        and 212.16 km² on PSA / PhilAtlas. Both figures stay on this site.
      </p>
    </div>
  );
}
