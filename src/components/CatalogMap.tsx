"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Map as LeafletMap, LayerGroup } from "leaflet";
import {
  catalogKindLabels,
  heritageCatalog,
} from "@/data/heritageCatalog";
import type { HeritageCatalogKind } from "@/types/content";
import Link from "next/link";
import { catalogHref } from "@/lib/heritageLinks";
import { catalogDisplayName, stripCatalogHtml } from "@/lib/heritageProfile";

const kinds: Array<HeritageCatalogKind | "all"> = [
  "all",
  "house",
  "church",
  "school",
  "civic",
  "plaza",
  "cemetery",
  "ruins",
];

export function CatalogMap() {
  const mapped = useMemo(
    () => heritageCatalog.filter((item) => item.lat && item.lng),
    [],
  );
  const [kind, setKind] = useState<HeritageCatalogKind | "all">("all");
  const [selectedId, setSelectedId] = useState(mapped[0]?.id ?? "");
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<LeafletMap | null>(null);
  const layerRef = useRef<LayerGroup | null>(null);

  const visible = useMemo(
    () => mapped.filter((item) => (kind === "all" ? true : item.kind === kind)),
    [kind, mapped],
  );
  const selected = visible.find((item) => item.id === selectedId) ?? visible[0];

  useEffect(() => {
    let cancelled = false;

    async function init() {
      if (!mapRef.current || mapInstance.current) return;
      const L = (await import("leaflet")).default;
      if (cancelled || !mapRef.current || mapInstance.current) return;
      const map = L.map(mapRef.current, {
        scrollWheelZoom: false,
        center: [13.9631, 121.5242],
        zoom: 15,
      });
      mapInstance.current = map;
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(map);
      layerRef.current = L.layerGroup().addTo(map);
      setTimeout(() => map.invalidateSize(), 60);
    }

    void init();
    return () => {
      cancelled = true;
      mapInstance.current?.remove();
      mapInstance.current = null;
      layerRef.current = null;
    };
  }, []);

  useEffect(() => {
    async function draw() {
      const map = mapInstance.current;
      const layer = layerRef.current;
      if (!map || !layer) return;
      const L = (await import("leaflet")).default;
      layer.clearLayers();
      const bounds: [number, number][] = [];
      visible.forEach((item) => {
        if (!item.lat || !item.lng) return;
        bounds.push([item.lat, item.lng]);
        const marker = L.circleMarker([item.lat, item.lng], {
          radius: item.id === selected?.id ? 8 : 5,
          color: "#ffffff",
          weight: 1,
          fillColor: item.id === selected?.id ? "#d4452f" : "#1f4d3a",
          fillOpacity: 0.9,
        });
        marker.bindPopup(
          `<strong>${catalogDisplayName(item.name)}</strong><br/>${item.address}<br/><a href="${catalogHref(item.id)}">Open profile</a>`,
        );
        marker.on("click", () => setSelectedId(item.id));
        marker.addTo(layer);
      });
      if (bounds.length) map.fitBounds(bounds, { padding: [24, 24], maxZoom: 16 });
    }
    void draw();
  }, [visible, selected?.id]);

  return (
    <div className="editorial-panel overflow-hidden">
      <div className="border-b border-hairline px-4 py-3 sm:px-5">
        <p className="section-index">Catalog map</p>
        <h3 className="mt-1 text-2xl text-ink">Cultural properties on the street</h3>
        <p className="mt-1 text-sm text-muted">
          {mapped.length} of {heritageCatalog.length} listed properties have a
          published map point. Pins are a finding aid, not a survey.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {kinds.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setKind(item)}
              className={`scene-chip ${kind === item ? "is-active" : ""}`}
            >
              {item === "all" ? "All mapped" : catalogKindLabels[item]}
            </button>
          ))}
        </div>
      </div>
      <div className="grid lg:grid-cols-[1.4fr_0.8fr]">
        <div ref={mapRef} className="h-[420px] w-full" />
        <aside className="border-t border-hairline p-5 lg:border-t-0 lg:border-l">
          {selected ? (
            <>
              <p className="font-mono-metric text-[10px] tracking-wide text-terracotta uppercase">
                {catalogKindLabels[selected.kind]}
              </p>
              <h4 className="mt-1 text-xl text-ink">{catalogDisplayName(selected.name)}</h4>
              <p className="mt-2 text-sm text-coconut">
                {stripCatalogHtml(selected.description) ||
                  `${catalogKindLabels[selected.kind]} listed at ${selected.address || "an unpublished address"}.`}
              </p>
              <p className="mt-3 text-xs text-muted">{selected.address}</p>
              <Link
                href={catalogHref(selected.id)}
                className="mt-4 inline-block text-sm font-semibold text-terracotta hover:underline"
              >
                Open property profile →
              </Link>
            </>
          ) : (
            <p className="text-sm text-muted">No mapped properties in this filter.</p>
          )}
        </aside>
      </div>
    </div>
  );
}
