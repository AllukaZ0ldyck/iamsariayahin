"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Map as LeafletMap, LayerGroup } from "leaflet";
import { getRouteStops, walkingRoute } from "@/data/heritage";
import type { HeritageStop } from "@/types/content";
import { routeStats } from "@/lib/geo";
import { Route, Footprints } from "lucide-react";
import Link from "next/link";
import { catalogIdForStop } from "@/lib/heritageLinks";

export function HeritageMap() {
  const stops = useMemo(() => getRouteStops(), []);
  const [selectedId, setSelectedId] = useState(stops[0]?.id ?? "");
  const [showRoute, setShowRoute] = useState(true);
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<LeafletMap | null>(null);
  const routeLayer = useRef<LayerGroup | null>(null);
  const markersLayer = useRef<LayerGroup | null>(null);

  const selected: HeritageStop | undefined =
    stops.find((s) => s.id === selectedId) ?? stops[0];
  const stats = routeStats(stops.map((s) => s.coordinates));

  useEffect(() => {
    let cancelled = false;

    async function init() {
      if (!mapRef.current || mapInstance.current) return;
      const L = (await import("leaflet")).default;
      if (cancelled || !mapRef.current || mapInstance.current) return;

      const leafletContainer = mapRef.current as HTMLDivElement & {
        _leaflet_id?: number;
      };
      if (leafletContainer._leaflet_id) {
        leafletContainer._leaflet_id = undefined;
        leafletContainer.innerHTML = "";
      }

      const map = L.map(leafletContainer, {
        scrollWheelZoom: false,
        center: [13.9631, 121.5242],
        zoom: 17,
      });
      mapInstance.current = map;

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(map);

      const markers = L.layerGroup().addTo(map);
      const route = L.layerGroup().addTo(map);
      markersLayer.current = markers;
      routeLayer.current = route;

      stops.forEach((stop, index) => {
        const icon = L.divIcon({
          className: "",
          html: `<div class="heritage-marker">${index + 1}</div>`,
          iconSize: [28, 28],
          iconAnchor: [14, 14],
        });
        const marker = L.marker(
          [stop.coordinates.lat, stop.coordinates.lng],
          { icon },
        );
        marker.bindPopup(
          `<strong>${stop.shortName}</strong><br/>${stop.year ?? ""}`,
        );
        marker.on("click", () => setSelectedId(stop.id));
        marker.addTo(markers);
      });

      setTimeout(() => map.invalidateSize(), 50);
    }

    void init();

    return () => {
      cancelled = true;
      const map = mapInstance.current;
      mapInstance.current = null;
      markersLayer.current = null;
      routeLayer.current = null;
      map?.remove();

      const leafletContainer = mapRef.current as
        | (HTMLDivElement & { _leaflet_id?: number })
        | null;
      if (leafletContainer) {
        leafletContainer._leaflet_id = undefined;
        leafletContainer.innerHTML = "";
      }
    };
  }, [stops]);

  useEffect(() => {
    async function drawRoute() {
      const map = mapInstance.current;
      const layer = routeLayer.current;
      if (!map || !layer) return;
      const L = (await import("leaflet")).default;
      layer.clearLayers();
      if (!showRoute) return;

      const latLngs = stops.map(
        (s) => [s.coordinates.lat, s.coordinates.lng] as [number, number],
      );
      L.polyline(latLngs, {
        color: "#C4622D",
        weight: 4,
        opacity: 0.85,
        dashArray: "8 10",
      }).addTo(layer);
      map.fitBounds(latLngs, { padding: [40, 40] });
    }
    void drawRoute();
  }, [showRoute, stops]);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div className="editorial-panel overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline px-4 py-3">
          <div>
            <p className="section-index">MAP / WALKING ROUTE</p>
            <p className="font-serif text-lg text-ink">{walkingRoute.name}</p>
            <p className="font-mono-metric text-[10px] text-muted">
              OpenStreetMap · Poblacion Heritage Zone
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowRoute((v) => !v)}
            className={`inline-flex items-center gap-2 rounded-sm px-3 py-1.5 text-sm font-medium transition ${
              showRoute
                ? "bg-terracotta text-white"
                : "border border-hairline bg-card text-coconut"
            }`}
          >
            <Route className="h-4 w-4" aria-hidden />
            Walking route {showRoute ? "on" : "off"}
          </button>
        </div>

        <div ref={mapRef} className="h-[420px] w-full" />

        {showRoute ? (
          <div className="flex flex-wrap gap-4 border-t border-hairline bg-parchment-deep/50 px-4 py-3 text-sm">
            <p className="inline-flex items-center gap-2 text-coconut">
              <Footprints className="h-4 w-4 text-terracotta" aria-hidden />
              <span className="font-mono-metric text-xs">
                {stats.formattedDistance} · ~{stats.walkMinutes} min
              </span>{" "}
              walking (estimate, before stop time)
            </p>
          </div>
        ) : null}
      </div>

      <aside className="space-y-4">
        <div className="editorial-panel p-5">
          <p className="section-index">Selected stop</p>
          {selected ? (
            <>
              {selected.image ? (
                <img
                  src={selected.image.src}
                  alt={selected.image.alt}
                  className="mt-3 aspect-[16/10] w-full object-cover"
                />
              ) : null}
              <h2 className="mt-1 font-serif text-2xl text-ink">
                {selected.name}
              </h2>
              <p className="mt-1 text-sm text-muted">
                {selected.year}
                {selected.architect ? ` · ${selected.architect}` : ""}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-coconut">
                {selected.summary}
              </p>
              {selected.visitNote ? (
                <p className="mt-3 rounded-lg bg-parchment-deep px-3 py-2 text-xs text-muted">
                  {selected.visitNote}
                </p>
              ) : null}
              <ul className="mt-4 space-y-2">
                {selected.trivia.map((item) => (
                  <li
                    key={item}
                    className="border-l-2 border-banahaw pl-3 text-sm text-ink/90"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              {catalogIdForStop(selected.id) ? (
                <Link
                  href={`/heritage/${catalogIdForStop(selected.id)}`}
                  className="mt-4 inline-block text-sm font-semibold text-terracotta hover:underline"
                >
                  Open property profile →
                </Link>
              ) : null}
            </>
          ) : null}
        </div>

        <ol className="space-y-2">
          {stops.map((stop, index) => (
            <li key={stop.id}>
              <button
                type="button"
                onClick={() => setSelectedId(stop.id)}
                className={`flex w-full items-start gap-3 rounded-sm border px-3 py-2.5 text-left transition ${
                  selectedId === stop.id
                    ? "border-terracotta bg-terracotta/10"
                    : "border-hairline bg-card hover:bg-parchment-deep/40"
                }`}
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-sm bg-banahaw font-mono-metric text-[10px] font-bold text-parchment">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-ink">
                    {stop.shortName}
                  </span>
                  <span className="text-xs text-muted">{stop.address}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </aside>
    </div>
  );
}
