"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  catalogKindLabels,
  catalogSource,
  heritageCatalog,
} from "@/data/heritageCatalog";
import { catalogIdentity } from "@/lib/catalogIdentity";
import {
  catalogDisplayName,
  catalogHref,
  getHeritageProfile,
  stripCatalogHtml,
} from "@/lib/heritageProfile";
import { SiteImage } from "@/components/SiteImage";
import type { HeritageCatalogKind } from "@/types/content";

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

const PAGE_SIZE = 12;

export function HeritageCatalog() {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<HeritageCatalogKind | "all">("all");
  const [photosOnly, setPhotosOnly] = useState(false);
  const [mappedOnly, setMappedOnly] = useState(false);
  const [page, setPage] = useState(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return heritageCatalog.filter((item) => {
      const kindOk = kind === "all" ? true : item.kind === kind;
      if (!kindOk) return false;
      if (mappedOnly && (item.lat == null || item.lng == null)) return false;
      const profile = getHeritageProfile(item.id);
      if (photosOnly && (!profile || profile.photos.length === 0)) return false;
      if (!q) return true;
      return `${catalogDisplayName(item.name)} ${stripCatalogHtml(item.description)} ${item.address}`
        .toLowerCase()
        .includes(q);
    });
  }, [query, kind, photosOnly, mappedOnly]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pages - 1);
  const slice = filtered.slice(current * PAGE_SIZE, current * PAGE_SIZE + PAGE_SIZE);
  const photoCount = heritageCatalog.filter(
    (item) => (getHeritageProfile(item.id)?.photos.length ?? 0) > 0,
  ).length;

  return (
    <div className="space-y-5">
      <p className="max-w-3xl text-sm leading-relaxed text-muted">
        {heritageCatalog.length} cultural properties transcribed from the
        Wikipedia list. {photoCount} records currently have a freely licensed
        photograph on this site. The others are presented as archive entries,
        using the published name, street, and source note. Coordinates are the
        published points; Tumbaga ruins stay unmapped here because that list
        reused plaza coordinates.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setPage(0);
          }}
          placeholder="Search a house, street, or school…"
          className="w-full rounded-full border border-hairline bg-card px-4 py-2 text-base outline-none ring-terracotta/40 focus:ring-2"
        />
      </div>
      <div className="flex flex-wrap gap-2">
        {kinds.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => {
              setKind(item);
              setPage(0);
            }}
            className={`scene-chip ${kind === item ? "is-active" : ""}`}
          >
            {item === "all" ? "All" : catalogKindLabels[item]}
          </button>
        ))}
        <button
          type="button"
          onClick={() => {
            setPhotosOnly((value) => !value);
            setPage(0);
          }}
          className={`scene-chip ${photosOnly ? "is-active" : ""}`}
        >
          With photograph
        </button>
        <button
          type="button"
          onClick={() => {
            setMappedOnly((value) => !value);
            setPage(0);
          }}
          className={`scene-chip ${mappedOnly ? "is-active" : ""}`}
        >
          Mapped
        </button>
      </div>
      <p className="font-mono-metric text-xs text-muted">
        Showing {slice.length} of {filtered.length}
      </p>
      <ol className="archive-list">
        {slice.map((item) => {
          const profile = getHeritageProfile(item.id);
          const photo = profile?.photos[0];
          const identity = catalogIdentity(item);
          return (
            <li key={item.id}>
              <Link
                href={catalogHref(item.id)}
                className={`archive-entry ${identity.tone} ${photo ? "has-photo" : ""}`}
              >
                {photo ? (
                  <span className="archive-photo relative block min-h-[10.5rem] overflow-hidden">
                    <SiteImage
                      src={photo.src}
                      alt={photo.alt}
                      className="absolute inset-0 h-full w-full object-cover"
                      sizes="(max-width: 768px) 100vw, 280px"
                    />
                  </span>
                ) : (
                  <span className="archive-plate" aria-hidden="true">
                    <span className="archive-number">{identity.number}</span>
                    <span className="archive-street">
                      {identity.street ?? "Street unpublished"}
                    </span>
                    {identity.year ? (
                      <span className="archive-year">{identity.year}</span>
                    ) : (
                      <span className="archive-year">Year unpublished</span>
                    )}
                  </span>
                )}
                <span className="archive-copy">
                  <span className="archive-kicker">
                    {identity.number} · {catalogKindLabels[item.kind]}
                    {photo ? " · Photograph on file" : ""}
                  </span>
                  <span className="archive-name">{identity.name}</span>
                  <span className="archive-address">
                    {item.address || "Address unpublished"}
                  </span>
                  <span className="archive-note">
                    {identity.note ??
                      "The cultural-property list records this name and address without a historical note."}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          className="scene-chip"
          disabled={current === 0}
          onClick={() => setPage((value) => Math.max(0, value - 1))}
        >
          Previous
        </button>
        <p className="font-mono-metric text-xs text-muted">
          Page {current + 1} / {pages}
        </p>
        <button
          type="button"
          className="scene-chip"
          disabled={current >= pages - 1}
          onClick={() => setPage((value) => Math.min(pages - 1, value + 1))}
        >
          Next
        </button>
      </div>
      <p className="text-xs text-muted">
        Source:{" "}
        <a
          href={catalogSource.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-terracotta hover:underline"
        >
          {catalogSource.label}
        </a>
      </p>
    </div>
  );
}
