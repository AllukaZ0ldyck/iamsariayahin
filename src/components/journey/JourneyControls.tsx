"use client";

import { Pause, Play } from "lucide-react";

type Props = {
  playing: boolean;
  sceneKey: string;
  onToggle: () => void;
};

export function JourneyControls({ playing, sceneKey, onToggle }: Props) {
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        className="btn-icon"
        onClick={onToggle}
        aria-label={playing ? "Pause town journey" : "Play town journey"}
      >
        {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
      </button>
      <div className="h-1.5 w-20 overflow-hidden rounded-full bg-ink/10 sm:w-28">
        <div
          key={`${sceneKey}-${playing ? "play" : "pause"}`}
          className={`journey-progress-bar h-full bg-terracotta ${playing ? "is-playing" : ""}`}
        />
      </div>
    </div>
  );
}
