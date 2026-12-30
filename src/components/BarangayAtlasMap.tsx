"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type {
  Map as LeafletMap,
  GeoJSON as LeafletGeoJSON,
  Path,
  Marker,
} from "leaflet";
import Link from "next/link";
import { barangays, zoneLabels } from "@/data/barangays";
import { barangayPortrait } from "@/lib/barangayMedia";
import { matchBarangay } from "@/lib/barangayMatch";
import type { Barangay, BarangayZone } from "@/types/content";
import { MapPinned } from "lucide-react";

const zoneFill: Record<BarangayZone, string> = {
  poblacion: "#C4622D",
  upland: "#1E4D3A",
  plains: "#8B6914",
  coastal: "#2F6B52",
};

type FeatureProps = {
  adm4_en?: string;
  area_km2?: number;
};

function styleFor(zone: BarangayZone | undefined, active: boolean, hovered: boolean) {
  const base = zone ? zoneFill[zone] : "#5C4033";
  return {
    color: active || hovered ? "#1C1917" : base,
    weight: active ? 2.5 : hovered ? 2 : 1.25,
    opacity: 1,
    fillColor: base,
    fillOpacity: active ? 0.55 : hovered ? 0.42 : 0.22,
  };
}

export function BarangayAtlasMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<LeafletMap | null>(null);
  const geoLayer = useRef<LeafletGeoJSON | null>(null);
  const layerBySlug = useRef<Map<string, Path>>(new Map());
  const markerBySlug = useRef<Map<string, Marker>>(new Map());
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selected = useMemo(
    () => barangays.find((b) => b.slug === selectedSlug) ?? null,
    [selectedSlug],
  );

  const activeSlug = hoveredSlug ?? selectedSlug;

  useEffect(() => {
    let cancelled = false;

    async function init() {
      const container = mapRef.current;
      if (!container || mapInstance.current) return;

      const L = (await import("leaflet")).default;
      if (cancelled || !mapRef.current || mapInstance.current) return;

      // React Strict Mode remounts can leave Leaflet's internal id on the node.
      const leafletContainer = mapRef.current as HTMLDivElement & {
        _leaflet_id?: number;
      };
      if (leafletContainer._leaflet_id) {
        leafletContainer._leaflet_id = undefined;
        leafletContainer.innerHTML = "";
      }

      const map = L.map(leafletContainer, {
        scrollWheelZoom: false,
        zoomControl: true,
        attributionControl: true,
      });
      mapInstance.current = map;

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(map);

      try {
        const res = await fetch("/geo/sariaya-barangays.geojson");
        if (!res.ok) throw new Error("Failed to load barangay boundaries");
        const geojson = await res.json();
        if (cancelled || mapInstance.current !== map) {
          map.remove();
          return;
        }

        const layer = L.geoJSON(geojson, {
          style: (feature) => {
            const name = (feature?.properties as FeatureProps | undefined)?.adm4_en ?? "";
            const match = matchBarangay(name, barangays);
            return styleFor(match?.zone, false, false);
          },
          onEachFeature: (feature, lyr) => {
            const name = (feature.properties as FeatureProps)?.adm4_en ?? "Barangay";
            const match = matchBarangay(name, barangays);
            const slug = match?.slug;
            const path = lyr as Path;

            if (slug) {
              layerBySlug.current.set(slug, path);
            }

            path.on({
              mouseover: () => {
                if (slug) setHoveredSlug(slug);
              },
              mouseout: () => {
                setHoveredSlug((prev) => (prev === slug ? null : prev));
              },
              click: () => {
                if (slug) setSelectedSlug(slug);
              },
            });

            // Centroid pin from polygon bounds
            if ("getBounds" in lyr && typeof lyr.getBounds === "function") {
              const center = lyr.getBounds().getCenter();
              const icon = L.divIcon({
                className: "barangay-pin-wrap",
                html: `<button type="button" class="barangay-pin" data-slug="${slug ?? ""}" aria-label="${name}"><span></span></button>`,
                iconSize: [18, 18],
                iconAnchor: [9, 9],
              });
              const marker = L.marker(center, { icon, riseOnHover: true });
              marker.on("mouseover", () => {
                if (slug) setHoveredSlug(slug);
              });
              marker.on("mouseout", () => {
                setHoveredSlug((prev) => (prev === slug ? null : prev));
              });
              marker.on("click", () => {
                if (slug) setSelectedSlug(slug);
              });
              marker.addTo(map);
              if (slug) markerBySlug.current.set(slug, marker);
            }
          },
        });

        layer.addTo(map);
        geoLayer.current = layer;
        map.fitBounds(layer.getBounds(), { padding: [28, 28] });
        setReady(true);
        setTimeout(() => map.invalidateSize(), 60);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Map failed to load");
      }
    }

    void init();

    return () => {
      cancelled = true;
      const map = mapInstance.current;
      mapInstance.current = null;
      geoLayer.current = null;
      layerBySlug.current.clear();
      markerBySlug.current.clear();
      map?.remove();

      const leafletContainer = mapRef.current as
        | (HTMLDivElement & { _leaflet_id?: number })
        | null;
      if (leafletContainer) {
        leafletContainer._leaflet_id = undefined;
        leafletContainer.innerHTML = "";
      }
    };
  }, []);

  // Hover / select visual updates + lift class on pin
  useEffect(() => {
    layerBySlug.current.forEach((path, slug) => {
      const match = barangays.find((b) => b.slug === slug);
      const active = selectedSlug === slug;
      const hovered = hoveredSlug === slug;
      path.setStyle(styleFor(match?.zone, active, hovered));
      if (active || hovered) {
        path.bringToFront();
      }
    });

    markerBySlug.current.forEach((marker, slug) => {
      const el = marker.getElement();
      const pin = el?.querySelector(".barangay-pin");
      if (!pin) return;
      pin.classList.toggle("is-active", selectedSlug === slug);
      pin.classList.toggle("is-hover", hoveredSlug === slug);
    });
  }, [selectedSlug, hoveredSlug]);

  return (
    <div className="editorial-panel overflow-hidden">
      <div className="border-b border-hairline px-4 py-3 sm:px-5">
        <p className="section-index">00 / ATLAS</p>
        <h2 className="mt-1 font-serif text-2xl text-ink sm:text-3xl">
          Sariaya barangay map
        </h2>
        <p className="mt-1 text-sm text-muted">
          All 43 barangays outlined. Hover or click a pin or polygon for
          population change, elevation, households, and mapped places.
        </p>
      </div>

      <div className="grid gap-0 lg:grid-cols-[1.55fr_1fr]">
        <div className="relative border-b border-hairline lg:border-r lg:border-b-0">
          <div ref={mapRef} className="h-[480px] w-full bg-parchment-deep sm:h-[560px]" />
          {!ready && !error ? (
            <div className="absolute inset-0 flex items-center justify-center bg-parchment/70 text-sm text-muted">
              Loading barangay outlines…
            </div>
          ) : null}
          {error ? (
            <div className="absolute inset-0 flex items-center justify-center bg-parchment text-sm text-terracotta">
              {error}
            </div>
          ) : null}

          <div className="pointer-events-none absolute bottom-3 left-3 flex flex-wrap gap-2">
            {(Object.keys(zoneFill) as BarangayZone[]).map((z) => (
              <span
                key={z}
                className="pointer-events-none inline-flex items-center gap-1.5 rounded-sm border border-hairline bg-card/95 px-2 py-1 text-[10px] text-ink shadow-sm"
              >
                <span
                  className="inline-block h-2.5 w-2.5 rounded-sm"
                  style={{ background: zoneFill[z] }}
                />
                {zoneLabels[z]}
              </span>
            ))}
          </div>
        </div>

        <aside className="flex flex-col lg:max-h-[560px] lg:overflow-y-auto">
          <div className="flex-1 px-4 py-5 sm:px-5">
            {selected || activeSlug ? (
              <BarangayInfo
                barangay={
                  selected ??
                  barangays.find((b) => b.slug === activeSlug) ??
                  null
                }
                preview={!selected && Boolean(hoveredSlug)}
              />
            ) : (
              <div className="flex h-full min-h-[200px] flex-col justify-center text-sm text-muted">
                <MapPinned className="mb-3 h-6 w-6 text-terracotta" aria-hidden />
                <p className="font-serif text-xl text-ink">Explore the map</p>
                <p className="mt-2 max-w-sm">
                  Move over a barangay outline or pin. Click to lock the info
                  panel and open the full profile.
                </p>
              </div>
            )}
          </div>

          <div className="border-t border-hairline px-4 py-3 sm:px-5">
            <p className="font-mono-metric text-[10px] leading-relaxed text-muted">
              Boundaries: philippines-json-maps (NAMRIA / PSA via UN OCHA COD-AB,
              a guide, not a legal cadastral line). Pins mark polygon centers.
              Elevations and reference points are PhilAtlas estimates.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

function BarangayInfo({
  barangay,
  preview,
}: {
  barangay: Barangay | null;
  preview: boolean;
}) {
  if (!barangay) return null;
  const change = barangay.populationChangePct;
  const places = barangay.places.slice(0, 4);
  const portrait = barangayPortrait(barangay);

  return (
    <div className={preview ? "opacity-90" : ""}>
      <p className="section-index">
        {preview ? "Hover" : "Selected"} · {zoneLabels[barangay.zone]}
      </p>
      <h3 className="mt-2 font-serif text-2xl text-ink">{barangay.name}</h3>
      <p className="mt-1 text-xs text-muted">
        {barangay.classification}
        {barangay.coastal ? " · coastal" : ""} · {barangay.elevationM.toFixed(1)} m
      </p>
      {portrait ? (
        <img
          src={portrait.src}
          alt={portrait.alt}
          className="mt-3 h-32 w-full rounded-sm object-cover"
        />
      ) : null}
      <dl className="mt-4 grid grid-cols-2 gap-3">
        <div>
          <dt className="text-[10px] tracking-wide text-muted uppercase">
            Population 2020
          </dt>
          <dd className="font-mono-metric text-lg text-ink">
            {barangay.population2020.toLocaleString()}
          </dd>
        </div>
        <div>
          <dt className="text-[10px] tracking-wide text-muted uppercase">
            Change since 2015
          </dt>
          <dd className="font-mono-metric text-lg text-ink">
            {change > 0 ? "+" : ""}
            {change.toFixed(1)}%
          </dd>
        </div>
        <div>
          <dt className="text-[10px] tracking-wide text-muted uppercase">
            Land area
          </dt>
          <dd className="font-mono-metric text-lg text-ink">
            {barangay.landAreaHa.toLocaleString()} ha
          </dd>
        </div>
        <div>
          <dt className="text-[10px] tracking-wide text-muted uppercase">
            Households 2015
          </dt>
          <dd className="font-mono-metric text-lg text-ink">
            {barangay.households2015.toLocaleString()}
          </dd>
        </div>
      </dl>
      <p className="mt-4 line-clamp-5 text-sm leading-relaxed text-coconut">
        {barangay.summary}
      </p>
      {places.length > 0 ? (
        <ul className="mt-3 space-y-1 text-xs text-banahaw">
          {places.map((place) => (
            <li key={place.name}>
              {place.kind} · {place.name}
            </li>
          ))}
        </ul>
      ) : null}
      {!preview ? (
        <Link
          href={`/barangays/${barangay.slug}`}
          className="mt-5 inline-block rounded-sm bg-banahaw px-4 py-2 text-sm font-semibold text-parchment hover:bg-banahaw-soft"
        >
          Open full profile →
        </Link>
      ) : null}
    </div>
  );
}
