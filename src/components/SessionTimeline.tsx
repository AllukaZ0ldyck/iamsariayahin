"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { getMeasure, sessionRecords } from "@/data/legislation";

const kinds = ["all", "regular", "committee", "online", "activity"] as const;

export function SessionTimeline() {
  const [kind, setKind] = useState<(typeof kinds)[number]>("all");
  const [activeId, setActiveId] = useState(sessionRecords.at(-1)?.id ?? "");
  const visible = useMemo(
    () =>
      sessionRecords.filter((session) =>
        kind === "all" ? true : session.kind === kind,
      ),
    [kind],
  );
  const active =
    visible.find((session) => session.id === activeId) ?? visible[0] ?? null;

  return (
    <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <div className="flex flex-wrap gap-2">
          {kinds.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setKind(item)}
              className={`scene-chip ${kind === item ? "is-active" : ""}`}
            >
              {item === "all" ? "All sittings" : item}
            </button>
          ))}
        </div>
        <ol className="mt-4 space-y-2">
          {visible.map((session) => (
            <li key={session.id}>
              <button
                type="button"
                onClick={() => setActiveId(session.id)}
                className={`w-full rounded-2xl border px-4 py-3 text-left transition ${
                  active?.id === session.id
                    ? "border-ink bg-ink text-white"
                    : "border-hairline bg-white/80 hover:border-terracotta"
                }`}
              >
                <span className="font-mono-metric text-[10px] tracking-wide uppercase opacity-70">
                  {session.date} · {session.kind}
                </span>
                <span className="mt-1 block text-sm font-semibold">
                  {session.label}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      {active ? (
        <article className="glass-card p-5">
          <p className="section-index">{active.kind}</p>
          <h3 className="mt-2 text-2xl text-ink">{active.label}</h3>
          <p className="mt-3 text-sm leading-relaxed text-coconut">
            {active.summary}
          </p>
          {active.measureSlugs.length > 0 ? (
            <ul className="mt-4 space-y-2">
              {active.measureSlugs.map((slug) => {
                const measure = getMeasure(slug);
                if (!measure) return null;
                return (
                  <li key={slug}>
                    <Link
                      href={`/legislation/${slug}`}
                      className="text-sm font-semibold text-terracotta hover:underline"
                    >
                      {measure.number ? `${measure.number} · ` : ""}
                      {measure.shortTitle}
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="mt-4 text-sm text-muted">
              No numbered measure from this sitting is in the public excerpts
              collected for this catalog.
            </p>
          )}
          <ul className="mt-4 space-y-1 text-sm">
            {active.sources.map((source) => (
              <li key={source.url}>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-terracotta hover:underline"
                >
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </article>
      ) : null}
    </div>
  );
}
