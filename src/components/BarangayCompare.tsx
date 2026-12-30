"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { barangays, zoneLabels } from "@/data/barangays";

export function BarangayCompare() {
  const sorted = useMemo(
    () => [...barangays].sort((a, b) => a.name.localeCompare(b.name)),
    [],
  );
  const [left, setLeft] = useState("castanas");
  const [right, setRight] = useState("sampaloc-bogon");
  const a = barangays.find((item) => item.slug === left) ?? barangays[0];
  const b = barangays.find((item) => item.slug === right) ?? barangays[1];

  const rows = [
    ["Zone", zoneLabels[a.zone], zoneLabels[b.zone]],
    ["2020 population", a.population2020.toLocaleString(), b.population2020.toLocaleString()],
    ["Land area", `${a.landAreaHa} ha`, `${b.landAreaHa} ha`],
    ["Elevation", `${a.elevationM.toFixed(0)} m`, `${b.elevationM.toFixed(0)} m`],
    ["Density", `${a.densityPerKm2}/km²`, `${b.densityPerKm2}/km²`],
    [
      "2015–2020 change",
      `${a.populationChangePct.toFixed(1)}%`,
      `${b.populationChangePct.toFixed(1)}%`,
    ],
  ];

  return (
    <div className="editorial-panel p-5">
      <p className="section-index">Compare barangays</p>
      <h2 className="mt-1 font-serif text-2xl text-ink">Coast to crater rim</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <label className="text-sm">
          First barangay
          <select
            value={left}
            onChange={(event) => setLeft(event.target.value)}
            className="mt-1 w-full rounded-sm border border-hairline bg-card px-3 py-2 text-base"
          >
            {sorted.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          Second barangay
          <select
            value={right}
            onChange={(event) => setRight(event.target.value)}
            className="mt-1 w-full rounded-sm border border-hairline bg-card px-3 py-2 text-base"
          >
            {sorted.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-hairline text-muted">
              <th className="py-2 pr-3 font-medium">Metric</th>
              <th className="py-2 pr-3 font-medium">
                <Link href={`/barangays/${a.slug}`} className="text-terracotta hover:underline">
                  {a.name}
                </Link>
              </th>
              <th className="py-2 font-medium">
                <Link href={`/barangays/${b.slug}`} className="text-terracotta hover:underline">
                  {b.name}
                </Link>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row[0]} className="border-b border-hairline">
                <td className="py-2 pr-3 text-muted">{row[0]}</td>
                <td className="py-2 pr-3 font-mono-metric">{row[1]}</td>
                <td className="py-2 font-mono-metric">{row[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
