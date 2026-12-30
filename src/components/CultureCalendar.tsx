"use client";

import { useMemo, useState } from "react";
import { calendarEvents } from "@/data/festivals";

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function CultureCalendar() {
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const events = useMemo(
    () => calendarEvents.filter((event) => event.month === month),
    [month],
  );
  const monthsWithEvents = useMemo(
    () => new Set(calendarEvents.map((event) => event.month)),
    [],
  );

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
        {months.map((label, index) => {
          const value = index + 1;
          const active = month === value;
          return (
            <button
              key={label}
              type="button"
              onClick={() => setMonth(value)}
              className={`rounded-sm border px-2 py-2 text-sm ${
                active
                  ? "border-terracotta bg-terracotta text-white"
                  : "border-hairline bg-card text-coconut"
              }`}
            >
              {label.slice(0, 3)}
              {monthsWithEvents.has(value) ? (
                <span className="mt-1 block font-mono-metric text-[10px] opacity-80">
                  feast
                </span>
              ) : (
                <span className="mt-1 block text-[10px] opacity-50">—</span>
              )}
            </button>
          );
        })}
      </div>
      {events.length === 0 ? (
        <p className="rounded-sm border border-dashed border-hairline px-4 py-6 text-sm text-muted">
          No town-wide feast is listed for {months[month - 1]}. Barangay fiesta
          dates are not invented here.
        </p>
      ) : (
        <ul className="grid gap-3 md:grid-cols-2">
          {events.map((event) => (
            <li key={event.id} className="editorial-panel p-4">
              <p className="font-mono-metric text-xs text-terracotta">
                {event.day
                  ? `${months[event.month - 1]} ${event.day}`
                  : months[event.month - 1]}
                {event.recurring ? " · Annual" : " · 2026 listing"}
              </p>
              <h3 className="mt-1 font-serif text-xl text-ink">{event.name}</h3>
              <p className="mt-2 text-sm text-coconut">{event.summary}</p>
              {event.location ? (
                <p className="mt-2 text-xs text-muted">{event.location}</p>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
