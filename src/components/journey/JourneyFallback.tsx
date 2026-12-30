"use client";

import { galleryPhoto } from "@/data/gallery";
import {
  sceneById,
  visibleHotspotsFor,
  type JourneyHotspot,
  type JourneySceneId,
} from "@/data/journey";

type Props = {
  sceneId: JourneySceneId;
  hotspotId: string | null;
  onSelectHotspot: (hotspot: JourneyHotspot) => void;
};

const SCENE_PHOTOS: Record<JourneySceneId, string> = {
  overview: "church-front",
  heritage: "church",
  agawan: "bagakay",
  banahaw: "church-2024-2",
  coast: "beach",
  community: "town-road",
};

export function JourneyFallback({ sceneId, hotspotId, onSelectHotspot }: Props) {
  const scene = sceneById(sceneId);
  const photo = galleryPhoto(scene.photoId ?? SCENE_PHOTOS[sceneId]);
  const hotspots = visibleHotspotsFor(sceneId);

  return (
    <div className="absolute inset-0 bg-[#d7e3dc]">
      {photo ? (
        <img
          src={photo.src}
          alt={photo.alt}
          className="h-full w-full object-cover"
        />
      ) : null}
      <div className="absolute inset-0 bg-gradient-to-r from-[#eef1ee]/80 via-[#eef1ee]/25 to-transparent" />
      <div className="absolute inset-x-0 bottom-28 z-10 flex flex-wrap justify-center gap-2 px-4">
        {hotspots.map((hotspot) => (
          <button
            key={hotspot.id}
            type="button"
            className={`journey-hotspot relative m-0 ${hotspotId === hotspot.id ? "is-active" : ""}`}
            onClick={() => onSelectHotspot(hotspot)}
            aria-label={`${hotspot.n}. ${hotspot.title}`}
          >
            <span>{hotspot.n}</span>
          </button>
        ))}
      </div>
      {sceneId === "banahaw" ? (
        <p className="absolute right-4 bottom-40 max-w-xs text-right text-xs text-ink/80">
          No licensed Mount Banahaw photograph is in the gallery. The church image
          is shown only as a town reference, not as the mountain.
        </p>
      ) : null}
    </div>
  );
}
