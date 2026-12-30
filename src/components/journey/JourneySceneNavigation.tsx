"use client";

import { journeyScenes, type JourneySceneId } from "@/data/journey";

type Props = {
  sceneId: JourneySceneId;
  onSelect: (id: JourneySceneId) => void;
};

export function JourneySceneNavigation({ sceneId, onSelect }: Props) {
  return (
    <div className="flex flex-1 gap-2 overflow-x-auto pb-1">
      {journeyScenes.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onSelect(item.id)}
          className={`scene-chip ${sceneId === item.id ? "is-active" : ""}`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
