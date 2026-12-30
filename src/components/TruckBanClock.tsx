"use client";

import { useEffect, useMemo, useState } from "react";
import { truckBan } from "@/data/legislation";

function manilaNow() {
  return new Date(
    new Date().toLocaleString("en-US", { timeZone: "Asia/Manila" }),
  );
}

function minutes(value: string) {
  const [h, m] = value.split(":").map(Number);
  return h * 60 + m;
}

export function TruckBanClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setNow(manilaNow()));
    const id = window.setInterval(() => setNow(manilaNow()), 30000);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearInterval(id);
    };
  }, []);

  const state = useMemo(() => {
    if (!now) return null;
    const day = now.getDay();
    const mins = now.getHours() * 60 + now.getMinutes();
    if (day === 0) {
      return {
        label: "Sunday — published ban hours are Monday to Saturday",
        tone: "window" as const,
      };
    }
    const banned = truckBan.banHours.some(
      (slot) => mins >= minutes(slot.start) && mins < minutes(slot.end),
    );
    const windowOpen = truckBan.windowHours.some(
      (slot) => mins >= minutes(slot.start) && mins < minutes(slot.end),
    );
    if (banned) {
      return { label: "Truck ban hours are in effect now", tone: "ban" as const };
    }
    if (windowOpen) {
      return { label: "Window hours — trucks may pass", tone: "window" as const };
    }
    return {
      label: "Outside the published ban and window hours",
      tone: "open" as const,
    };
  }, [now]);

  return (
    <div className="glass-card p-5">
      <p className="section-index">Live check · Asia/Manila</p>
      <h3 className="mt-2 text-2xl text-ink">Truck ban clock</h3>
      <p className="mt-2 text-sm text-coconut">
        Ordinance No. {truckBan.ordinance} regulates {truckBan.road}. Alternate
        route: {truckBan.alternate}. Days: {truckBan.days}.
      </p>
      <p
        className={`mt-4 rounded-2xl px-4 py-3 text-sm font-semibold ${
          state?.tone === "ban"
            ? "bg-terracotta/15 text-terracotta-deep"
            : "bg-banahaw/10 text-banahaw"
        }`}
      >
        {state?.label ?? "Reading local time…"}
        {now ? (
          <span className="mt-1 block font-mono-metric text-xs font-normal">
            {now.toLocaleString("en-PH", { hour12: true })}
          </span>
        ) : null}
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <p className="text-xs font-semibold tracking-wide text-muted uppercase">
            Ban hours
          </p>
          <ul className="mt-2 space-y-1 text-sm text-coconut">
            {truckBan.banHours.map((slot) => (
              <li key={slot.label}>{slot.label}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-wide text-muted uppercase">
            Window hours
          </p>
          <ul className="mt-2 space-y-1 text-sm text-coconut">
            {truckBan.windowHours.map((slot) => (
              <li key={slot.label}>{slot.label}</li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-4 text-xs text-muted">{truckBan.fine}</p>
    </div>
  );
}
