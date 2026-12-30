"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { journeyHotspots, type JourneyHotspot } from "@/data/journey";

type MarkerProps = {
  visibleIds: string[];
  selectedId: string | null;
};

const CLOSE_SPHERE_HIDE = 78;
const SPHERE_FULL_DISTANCE = 240;

function HotspotSphere({
  hotspot,
  visible,
  active,
}: {
  hotspot: JourneyHotspot;
  visible: boolean;
  active: boolean;
}) {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame(({ camera }) => {
    const node = mesh.current;
    if (!node) return;
    const distance = camera.position.distanceTo(node.position);
    const scale = THREE.MathUtils.clamp(distance / SPHERE_FULL_DISTANCE, 0.18, 1);
    node.scale.setScalar(scale);
    node.visible = visible && distance > CLOSE_SPHERE_HIDE;
  });

  return (
    <mesh ref={mesh} position={hotspot.position} visible={visible}>
      <sphereGeometry args={[0.8, 10, 10]} />
      <meshStandardMaterial
        color={active ? "#d4452f" : "#ffffff"}
        emissive={active ? "#d4452f" : "#1f4d3a"}
        emissiveIntensity={active ? 0.85 : 0.18}
        roughness={0.35}
      />
    </mesh>
  );
}

export function JourneyHotspotMarkers({ visibleIds, selectedId }: MarkerProps) {
  return (
    <group>
      {journeyHotspots.map((hotspot) => (
        <HotspotSphere
          key={hotspot.id}
          hotspot={hotspot}
          visible={visibleIds.includes(hotspot.id)}
          active={selectedId === hotspot.id}
        />
      ))}
    </group>
  );
}

type ProjectorProps = {
  visibleIds: string[];
};

const projected = new THREE.Vector3();
const worldPosition = new THREE.Vector3();
const lastState = new Map<string, string>();

type ScreenPin = {
  id: string;
  x: number;
  y: number;
  ox: number;
  oy: number;
  onScreen: boolean;
  close: boolean;
};

function pinClose(distance: number) {
  return distance < 150;
}

function pinSafeArea(width: number, height: number) {
  let top = 70;
  let bottom = height - 78;
  const constrainOverlay = width < 768 || width < height;
  if (constrainOverlay && typeof document !== "undefined") {
    const story = document.querySelector("article.glass-card");
    const controls = document.querySelector("[data-journey-controls]");
    if (story) {
      top = Math.max(top, story.getBoundingClientRect().bottom + 28);
    }
    if (controls) {
      bottom = Math.min(bottom, controls.getBoundingClientRect().top - 28);
    }
  }
  if (bottom - top < 96) {
    return { top: 70, bottom: height - 78 };
  }
  return { top, bottom };
}

function separatePins(pins: ScreenPin[], width: number, height: number) {
  const radius = width < 768 ? 28 : 28;
  const minDist = radius * 2 + (width < 768 ? 14 : 8);
  const safe = pinSafeArea(width, height);
  for (let iter = 0; iter < 28; iter += 1) {
    for (let i = 0; i < pins.length; i += 1) {
      const a = pins[i];
      if (!a.onScreen) continue;
      for (let j = i + 1; j < pins.length; j += 1) {
        const b = pins[j];
        if (!b.onScreen) continue;
        let dx = a.ox - b.ox;
        let dy = a.oy - b.oy;
        let dist = Math.hypot(dx, dy);
        if (dist < 0.001) {
          dx = (i - j) * 0.4;
          dy = 1;
          dist = Math.hypot(dx, dy);
        }
        if (dist >= minDist) continue;
        const push = (minDist - dist) / 2;
        const nx = dx / dist;
        const ny = dy / dist;
        a.ox += nx * push;
        a.oy += ny * push;
        b.ox -= nx * push;
        b.oy -= ny * push;
      }
      a.ox = Math.min(width - 26, Math.max(26, a.ox));
      a.oy = Math.min(safe.bottom, Math.max(safe.top, a.oy));
    }
  }
}

export function JourneyPinProjector({ visibleIds }: ProjectorProps) {
  const { camera, size } = useThree();

  useFrame(() => {
    const pins: ScreenPin[] = journeyHotspots.map((hotspot) => {
      const visible = visibleIds.includes(hotspot.id);
      projected.set(...hotspot.position).project(camera);
      const onScreen =
        visible &&
        projected.z < 1 &&
        projected.x > -1.15 &&
        projected.x < 1.15 &&
        projected.y > -1.15 &&
        projected.y < 1.15;
      const x = (projected.x * 0.5 + 0.5) * size.width;
      const y = (-projected.y * 0.5 + 0.5) * size.height;
      const distance = camera.position.distanceTo(worldPosition.set(...hotspot.position));
      return { id: hotspot.id, x, y, ox: x, oy: y, onScreen, close: pinClose(distance) };
    });
    separatePins(pins, size.width, size.height);

    pins.forEach((pin) => {
      const el = document.getElementById(`journey-pin-${pin.id}`);
      const anchor = document.getElementById(`journey-anchor-${pin.id}`);
      const line = document.getElementById(`journey-leader-${pin.id}`) as SVGLineElement | null;
      if (!el) return;
      const x = Math.round(pin.ox);
      const y = Math.round(pin.oy);
      const ax = Math.round(pin.x);
      const ay = Math.round(pin.y);
      const next = `${x},${y},${ax},${ay},${pin.onScreen ? 1 : 0},${pin.close ? 1 : 0}`;
      if (lastState.get(pin.id) === next) return;
      lastState.set(pin.id, next);
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      el.style.opacity = pin.onScreen ? "1" : "0";
      el.style.pointerEvents = pin.onScreen ? "auto" : "none";
      el.setAttribute("aria-hidden", pin.onScreen ? "false" : "true");
      el.tabIndex = pin.onScreen ? 0 : -1;
      el.classList.toggle("is-close", pin.close);
      if (anchor) {
        anchor.style.transform = `translate3d(${ax}px, ${ay}px, 0)`;
        anchor.style.opacity = pin.onScreen ? "1" : "0";
      }
      if (line) {
        line.setAttribute("x1", String(ax));
        line.setAttribute("y1", String(ay));
        line.setAttribute("x2", String(x));
        line.setAttribute("y2", String(y));
        line.style.opacity = pin.onScreen && (Math.abs(x - ax) > 3 || Math.abs(y - ay) > 3) ? "1" : "0";
      }
    });
  });

  return null;
}

type LayerProps = {
  selectedId: string | null;
  onSelect: (hotspot: JourneyHotspot) => void;
};

export function JourneyPinLayer({ selectedId, onSelect }: LayerProps) {
  return (
    <div className="pointer-events-none absolute inset-0 z-[6]">
      <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
        {journeyHotspots.map((hotspot) => (
          <line
            key={`leader-${hotspot.id}`}
            id={`journey-leader-${hotspot.id}`}
            className="journey-leader"
            x1="0"
            y1="0"
            x2="0"
            y2="0"
          />
        ))}
      </svg>
      {journeyHotspots.map((hotspot) => (
        <span
          key={`anchor-${hotspot.id}`}
          id={`journey-anchor-${hotspot.id}`}
          className="journey-anchor"
          aria-hidden="true"
        />
      ))}
      {journeyHotspots.map((hotspot) => {
        const active = selectedId === hotspot.id;
        return (
          <button
            key={hotspot.id}
            id={`journey-pin-${hotspot.id}`}
            type="button"
            className={`journey-hotspot ${active ? "is-active" : ""}`}
            aria-label={`${hotspot.n}. ${hotspot.title}`}
            aria-pressed={active}
            onPointerDown={(event) => event.stopPropagation()}
            onClick={(event) => {
              event.stopPropagation();
              onSelect(hotspot);
            }}
          >
            <span>{hotspot.n}</span>
            <em>{hotspot.title}</em>
          </button>
        );
      })}
    </div>
  );
}
