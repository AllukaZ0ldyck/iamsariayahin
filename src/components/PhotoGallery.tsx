"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { galleryPhotos } from "@/data/gallery";
import { SiteImage } from "@/components/SiteImage";
import type { GalleryPhoto } from "@/types/content";
import { documentaryLabel } from "@/lib/photoDocumentary";

const filters = [
  { id: "all", label: "All views" },
  { id: "heritage", label: "Heritage" },
  { id: "town", label: "Town" },
  { id: "coast", label: "Coast" },
  { id: "culture", label: "Culture" },
  { id: "food", label: "Food" },
  { id: "barangay", label: "Barangays" },
] as const;

type FilterId = (typeof filters)[number]["id"];

function spanClass(index: number, featured: boolean) {
  if (!featured) return "min-h-[220px]";
  if (index === 0) return "sm:col-span-2 sm:row-span-2 min-h-[320px] lg:min-h-[440px]";
  if (index === 3 || index === 6) return "lg:row-span-2 min-h-[280px]";
  return "min-h-[200px]";
}

export function PhotoGallery({
  limit,
  featured = false,
}: {
  limit?: number;
  featured?: boolean;
}) {
  const [filter, setFilter] = useState<FilterId>("all");
  const pool = useMemo(() => {
    const source = galleryPhotos.filter((photo) =>
      filter === "all" ? true : photo.category === filter,
    );
    return limit ? source.slice(0, limit) : source;
  }, [filter, limit]);
  const [index, setIndex] = useState<number | null>(null);
  const active = index === null ? null : pool[index];
  const showFilters = !limit;

  useEffect(() => {
    setIndex(null);
  }, [filter]);

  useEffect(() => {
    if (index === null) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setIndex(null);
      if (event.key === "ArrowRight") {
        setIndex((current) =>
          current === null ? current : (current + 1) % pool.length,
        );
      }
      if (event.key === "ArrowLeft") {
        setIndex((current) =>
          current === null
            ? current
            : (current - 1 + pool.length) % pool.length,
        );
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, pool.length]);

  return (
    <div>
      {showFilters ? (
        <div className="mb-5 flex flex-wrap gap-2">
          {filters.map((item) => {
            const count =
              item.id === "all"
                ? galleryPhotos.length
                : galleryPhotos.filter((photo) => photo.category === item.id)
                    .length;
            if (item.id !== "all" && count === 0) return null;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`scene-chip ${filter === item.id ? "is-active" : ""}`}
              >
                {item.label}
                <span className="ml-1 font-mono-metric text-[10px] opacity-70">
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      ) : null}

      <div
        className={`grid gap-3 ${
          featured
            ? "sm:grid-cols-2 lg:grid-cols-4"
            : "sm:grid-cols-2 lg:grid-cols-3"
        }`}
      >
        {pool.map((photo, photoIndex) => (
          <GalleryTile
            key={photo.id}
            photo={photo}
            className={spanClass(photoIndex, featured || !limit)}
            onOpen={() => setIndex(photoIndex)}
          />
        ))}
      </div>

      {active ? (
        <div
          className="fixed inset-0 z-[90] flex flex-col bg-ink/92 p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={active.caption}
          onClick={() => setIndex(null)}
        >
          <div
            className="mx-auto flex h-full w-full max-w-6xl flex-col"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 pb-3 text-white">
              <p className="font-mono-metric text-xs tracking-wide text-white/70">
                {String((index ?? 0) + 1).padStart(2, "0")} /{" "}
                {String(pool.length).padStart(2, "0")}
              </p>
              <button
                type="button"
                className="rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
                onClick={() => setIndex(null)}
                aria-label="Close photo"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center">
              <SiteImage
                src={active.src}
                alt={active.alt}
                priority
                className="max-h-full max-w-full rounded-2xl object-contain"
                sizes="100vw"
              />
              <button
                type="button"
                className="absolute left-2 rounded-full bg-white/15 p-2 text-white hover:bg-white/25 sm:left-0"
                onClick={() =>
                  setIndex((current) =>
                    current === null
                      ? current
                      : (current - 1 + pool.length) % pool.length,
                  )
                }
                aria-label="Previous photo"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                className="absolute right-2 rounded-full bg-white/15 p-2 text-white hover:bg-white/25 sm:right-0"
                onClick={() =>
                  setIndex((current) =>
                    current === null ? current : (current + 1) % pool.length,
                  )
                }
                aria-label="Next photo"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>

            <div className="mt-4 rounded-2xl bg-white/8 px-4 py-3 text-white">
              <p className="text-lg font-semibold">{active.caption}</p>
              <p className="mt-1 text-xs text-white/70">{documentaryLabel(active)}</p>
              <p className="mt-1 text-xs text-white/70">
                Photo: {active.credit} · {active.license} ·{" "}
                <a
                  href={active.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-white/30 underline-offset-2 hover:decoration-white"
                >
                  Wikimedia Commons
                </a>
              </p>
            </div>

            <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
              {pool.map((photo, photoIndex) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setIndex(photoIndex)}
                  className={`h-14 w-20 shrink-0 overflow-hidden rounded-lg ${
                    photoIndex === index
                      ? "ring-2 ring-terracotta"
                      : "opacity-70 hover:opacity-100"
                  }`}
                  aria-label={photo.caption}
                >
                  <SiteImage
                    src={photo.src}
                    alt=""
                    className="h-full w-full object-cover"
                    sizes="80px"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function GalleryTile({
  photo,
  className,
  onOpen,
}: {
  photo: GalleryPhoto;
  className: string;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className={`group relative overflow-hidden rounded-2xl bg-ink text-left shadow-[0_18px_40px_rgba(27,33,29,0.08)] ${className}`}
    >
      <SiteImage
        src={photo.src}
        alt={photo.alt}
        className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
      <span className="absolute inset-x-0 bottom-0 p-4">
        <span className="block font-mono-metric text-[10px] tracking-[0.16em] text-white/70 uppercase">
          {documentaryLabel(photo)}
        </span>
        <span className="mt-1 block text-sm font-semibold text-white">
          {photo.caption}
        </span>
      </span>
    </button>
  );
}
