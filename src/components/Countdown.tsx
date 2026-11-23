"use client";

import { useEffect, useState } from "react";
import { nextAgawanDate } from "@/data/festivals";

type Parts = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getParts(target: Date, now: Date): Parts {
  const diff = Math.max(0, target.getTime() - now.getTime());
  const secondsTotal = Math.floor(diff / 1000);
  return {
    days: Math.floor(secondsTotal / 86400),
    hours: Math.floor((secondsTotal % 86400) / 3600),
    minutes: Math.floor((secondsTotal % 3600) / 60),
    seconds: secondsTotal % 60,
  };
}

export function Countdown() {
  const [parts, setParts] = useState<Parts | null>(null);
  const [targetLabel, setTargetLabel] = useState("");

  useEffect(() => {
    const tick = () => {
      const target = nextAgawanDate(new Date());
      setTargetLabel(
        target.toLocaleDateString("en-PH", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        }),
      );
      setParts(getParts(target, new Date()));
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const cells = [
    { label: "Days", value: parts?.days },
    { label: "Hours", value: parts?.hours },
    { label: "Minutes", value: parts?.minutes },
    { label: "Seconds", value: parts?.seconds },
  ];

  return (
    <div className="rounded-2xl border border-terracotta/30 bg-gradient-to-br from-terracotta to-terracotta-deep p-6 text-white shadow-md">
      <p className="text-sm font-semibold tracking-wide text-white/80 uppercase">
        Countdown to Agawan Festival
      </p>
      <p className="mt-1 font-serif text-2xl sm:text-3xl">15 May · San Isidro Labrador</p>
      <p className="mt-1 text-sm text-white/85">
        {targetLabel ? `Next celebration: ${targetLabel}` : "Loading…"}
      </p>
      <div className="mt-6 grid grid-cols-4 gap-2 sm:gap-3">
        {cells.map((cell) => (
          <div
            key={cell.label}
            className="rounded-xl bg-white/15 px-2 py-3 text-center backdrop-blur-sm"
          >
            <p className="font-serif text-2xl sm:text-3xl tabular-nums">
              {cell.value == null ? "—" : String(cell.value).padStart(2, "0")}
            </p>
            <p className="mt-1 text-[10px] tracking-wider text-white/75 uppercase sm:text-xs">
              {cell.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
