"use client";

import { useMemo, useState } from "react";
import { LocateFixed } from "lucide-react";
import { getRouteStops } from "@/data/heritage";
import { formatKm, haversineKm, walkMinutes } from "@/lib/geo";

export function WalkLocator() {
  const stops = useMemo(() => getRouteStops(), []);
  const [status, setStatus] = useState<string>(
    "Use your location to see the nearest walking-tour stop.",
  );
  const [nearestId, setNearestId] = useState<string | null>(null);

  function locate() {
    if (!navigator.geolocation) {
      setStatus("This browser cannot share a location.");
      return;
    }
    setStatus("Looking up your location…");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const here = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };
        const ranked = stops
          .map((stop) => ({
            stop,
            km: haversineKm(here, stop.coordinates),
          }))
          .sort((a, b) => a.km - b.km);
        const nearest = ranked[0];
        setNearestId(nearest.stop.id);
        setStatus(
          `Nearest stop: ${nearest.stop.shortName}, about ${formatKm(nearest.km)} straight-line · ~${walkMinutes(nearest.km)} min walk. Street distance is longer.`,
        );
      },
      () => {
        setStatus("Location permission was denied or unavailable. The checklist still works.");
      },
      { enableHighAccuracy: true, timeout: 8000 },
    );
  }

  const nearest = stops.find((stop) => stop.id === nearestId);

  return (
    <div className="editorial-panel p-5">
      <p className="section-index">On the street</p>
      <h3 className="mt-1 text-2xl text-ink">Walking mode</h3>
      <p className="mt-2 text-sm text-coconut">{status}</p>
      {nearest ? (
        <p className="mt-2 text-sm text-muted">{nearest.visitNote ?? nearest.summary}</p>
      ) : null}
      <button
        type="button"
        onClick={locate}
        className="btn-pill btn-pill-primary mt-4"
      >
        <LocateFixed className="h-4 w-4" />
        Find nearest stop
      </button>
    </div>
  );
}
