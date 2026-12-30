"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { JourneyControls } from "@/components/journey/JourneyControls";
import { JourneyFallback } from "@/components/journey/JourneyFallback";
import { JourneyPinLayer } from "@/components/journey/JourneyHotspots";
import { JourneySceneNavigation } from "@/components/journey/JourneySceneNavigation";
import { JourneyStoryCard } from "@/components/journey/JourneyStoryCard";
import {
  hotspotById,
  journeyScenes,
  sceneById,
  type JourneyHotspot,
  type JourneySceneId,
} from "@/data/journey";
import {
  qualityFromViewport,
  type JourneyQuality,
} from "@/data/journeyWorld";

const JourneyCanvas = dynamic(() => import("@/components/journey/JourneyCanvas"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 grid place-items-center bg-[#d7e3dc] text-sm text-coconut">
      Loading the Sariaya landscape…
    </div>
  ),
});

const AUTO_MS = 9000;

let webglSupport: boolean | null = null;

function webglAvailable() {
  if (webglSupport !== null) return webglSupport;
  try {
    const canvas = document.createElement("canvas");
    webglSupport = Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    webglSupport = false;
  }
  return webglSupport;
}

function subscribeNoop() {
  return () => {};
}

function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    target.isContentEditable
  );
}

export function TownJourney() {
  const [sceneId, setSceneId] = useState<JourneySceneId>("overview");
  const [hotspotId, setHotspotId] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [quality, setQuality] = useState<JourneyQuality | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const canRender3d = useSyncExternalStore(subscribeNoop, webglAvailable, () => true);
  const orbit = useRef({ x: 0, y: 0 });
  const scrollOffset = useRef(0);
  const drag = useRef<{ x: number; y: number; ox: number; oy: number } | null>(
    null,
  );

  const scene = sceneById(sceneId);
  const hotspot = hotspotById(hotspotId);
  const sceneIndex = journeyScenes.findIndex((item) => item.id === sceneId);

  const card = useMemo(() => {
    if (hotspot) {
      return {
        kicker: `Stop ${String(hotspot.n).padStart(2, "0")}`,
        title: hotspot.title,
        body: hotspot.body,
        href: hotspot.href,
        cta: "Open this place",
        photoId: hotspot.photoId,
      };
    }
    return {
      kicker: scene.kicker,
      title: scene.title,
      body: scene.body,
      href: scene.href,
      cta: scene.cta,
    };
  }, [hotspot, scene]);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      const reduced = motion.matches;
      setReducedMotion(reduced);
      setQuality(qualityFromViewport(window.innerWidth, reduced));
      if (reduced) setPlaying(false);
    };
    apply();
    motion.addEventListener("change", apply);
    window.addEventListener("resize", apply);
    return () => {
      motion.removeEventListener("change", apply);
      window.removeEventListener("resize", apply);
    };
  }, []);

  useEffect(() => {
    if (!playing || reducedMotion) return;
    const timer = window.setTimeout(() => {
      const next = journeyScenes[(sceneIndex + 1) % journeyScenes.length];
      setSceneId(next.id);
      setHotspotId(null);
      orbit.current = { x: 0, y: 0 };
    }, AUTO_MS);
    return () => window.clearTimeout(timer);
  }, [playing, reducedMotion, sceneIndex]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (isTypingTarget(event.target)) return;
      if (event.key === "ArrowRight") {
        const next = journeyScenes[(sceneIndex + 1) % journeyScenes.length];
        goTo(next.id);
      }
      if (event.key === "ArrowLeft") {
        const prev =
          journeyScenes[
            (sceneIndex - 1 + journeyScenes.length) % journeyScenes.length
          ];
        goTo(prev.id);
      }
      if (event.key === " ") {
        event.preventDefault();
        setPlaying((value) => !value);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sceneIndex]);

  useEffect(() => {
    function onScroll() {
      scrollOffset.current = Math.min(
        1,
        window.scrollY / Math.max(window.innerHeight, 1),
      );
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function goTo(id: JourneySceneId) {
    setSceneId(id);
    setHotspotId(null);
    orbit.current = { x: 0, y: 0 };
    setPlaying(false);
  }

  function selectHotspot(item: JourneyHotspot) {
    setSceneId(item.scene);
    setHotspotId(item.id);
    setPlaying(false);
  }

  return (
    <section
      className="relative isolate h-[100svh] min-h-[520px] overflow-hidden bg-[#d7e3dc]"
      aria-label="Interactive Sariaya town journey"
    >
      <div
        className="absolute inset-0 cursor-grab active:cursor-grabbing"
        onPointerDown={(event) => {
          drag.current = {
            x: event.clientX,
            y: event.clientY,
            ox: orbit.current.x,
            oy: orbit.current.y,
          };
          (event.currentTarget as HTMLDivElement).setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!drag.current) return;
          if (playing) setPlaying(false);
          orbit.current = {
            x: drag.current.ox + (event.clientX - drag.current.x) * 0.08,
            y: drag.current.oy + (event.clientY - drag.current.y) * 0.05,
          };
        }}
        onPointerUp={() => {
          drag.current = null;
        }}
      >
        {canRender3d && quality === null ? (
          <div className="absolute inset-0 grid place-items-center bg-[#d7e3dc] text-sm text-coconut">
            Loading the Sariaya landscape…
          </div>
        ) : canRender3d && quality ? (
          <JourneyCanvas
            sceneId={sceneId}
            hotspotId={hotspotId}
            playing={playing}
            quality={quality}
            reducedMotion={reducedMotion}
            orbit={orbit}
            scrollOffset={scrollOffset}
          />
        ) : (
          <JourneyFallback
            sceneId={sceneId}
            hotspotId={hotspotId}
            onSelectHotspot={selectHotspot}
          />
        )}
        {canRender3d ? (
          <JourneyPinLayer selectedId={hotspotId} onSelect={selectHotspot} />
        ) : null}
      </div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#eef1ee]/70 via-transparent to-transparent" />

      <div className="pointer-events-none absolute inset-x-0 top-16 z-10 px-4 sm:px-8 lg:top-24">
        <div className="max-w-md">
          <JourneyStoryCard card={card} />
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 px-3 pb-4 sm:px-6">
        <div
          data-journey-controls
          className="glass-card mx-auto flex max-w-5xl flex-col gap-3 p-3 sm:flex-row sm:items-center"
        >
          <JourneyControls
            playing={playing && !reducedMotion}
            sceneKey={`${sceneId}-${hotspotId ?? "scene"}`}
            onToggle={() => setPlaying((value) => !value)}
          />
          <JourneySceneNavigation sceneId={sceneId} onSelect={goTo} />
          <span className="hidden sm:inline-flex">
            <Link href="/discover" className="btn-pill btn-pill-primary">
              All places
              <ChevronRight className="h-4 w-4" />
            </Link>
          </span>
        </div>
        <p className="mt-2 text-center text-[11px] text-coconut/80">
          Drag to look around · tap a numbered pin · arrow keys change scenes · Map data © OpenStreetMap contributors
        </p>
      </div>
    </section>
  );
}
