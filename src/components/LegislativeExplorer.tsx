"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { FileText, Search } from "lucide-react";
import {
  catalogStats,
  kindLabels,
  legislationCatalog,
  topicLabels,
  type MeasureKind,
} from "@/data/legislation";
import { filterMeasures } from "@/lib/legislationSearch";

const kinds: Array<MeasureKind | "all"> = [
  "all",
  "ordinance",
  "kautusan",
  "code",
  "appropriation",
  "resolution",
  "executive-order",
  "provincial-review",
];

export function LegislativeExplorer() {
  const stats = catalogStats();
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<MeasureKind | "all">("all");
  const [year, setYear] = useState<number | "all">("all");
  const [topic, setTopic] = useState<string | "all">("all");
  const [hasPdf, setHasPdf] = useState(false);
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const [page, setPage] = useState(0);
  const pageSize = 20;

  const results = useMemo(
    () => filterMeasures({ query, kind, year, topic, hasPdf }),
    [query, kind, year, topic, hasPdf],
  );
  const pages = Math.max(1, Math.ceil(results.length / pageSize));
  const current = Math.min(page, pages - 1);
  const slice = results.slice(current * pageSize, current * pageSize + pageSize);

  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: "Catalog records",
            value: stats.total,
            apply: () => {
              setKind("all");
              setHasPdf(false);
              setQuery("");
              setPage(0);
            },
          },
          {
            label: "Ordinances & codes",
            value: stats.ordinances,
            apply: () => {
              setKind("ordinance");
              setHasPdf(false);
              setPage(0);
            },
          },
          {
            label: "Resolutions",
            value: stats.resolutions,
            apply: () => {
              setKind("resolution");
              setHasPdf(false);
              setPage(0);
            },
          },
          {
            label: "With PDF",
            value: stats.withPdf,
            apply: () => {
              setHasPdf(true);
              setQuery("");
              setPage(0);
            },
          },
        ].map((card) => (
          <button
            key={card.label}
            type="button"
            onClick={card.apply}
            className="glass-card p-4 text-left transition hover:-translate-y-0.5"
          >
            <p className="text-[11px] tracking-[0.16em] text-muted uppercase">
              {card.label}
            </p>
            <p className="mt-2 font-mono-metric text-3xl text-ink">{card.value}</p>
          </button>
        ))}
      </div>

      <div className="glass-card p-4">
        <label className="flex items-center gap-2 rounded-full border border-hairline bg-white px-3">
          <Search className="h-4 w-4 text-muted" aria-hidden />
          <input
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(0);
            }}
            placeholder="Search number, title, hog, truck ban, Sampaloc…"
            className="w-full bg-transparent py-2.5 text-base outline-none"
          />
        </label>

        <div className="mt-4 flex flex-wrap gap-2">
          {kinds.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                setKind(item);
                setPage(0);
              }}
              className={`scene-chip ${kind === item ? "is-active" : ""}`}
            >
              {item === "all" ? "All types" : kindLabels[item]}
            </button>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setYear("all");
              setPage(0);
            }}
            className={`scene-chip ${year === "all" ? "is-active" : ""}`}
          >
            All years
          </button>
          {stats.years.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                setYear(item);
                setPage(0);
              }}
              className={`scene-chip ${year === item ? "is-active" : ""}`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setTopic("all");
              setPage(0);
            }}
            className={`scene-chip ${topic === "all" ? "is-active" : ""}`}
          >
            All topics
          </button>
          {Object.entries(topicLabels).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setTopic(id);
                setPage(0);
              }}
              className={`scene-chip ${topic === id ? "is-active" : ""}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <p className="text-sm text-muted">
        {results.length} of {legislationCatalog.length} records match. Tap a row
        to preview, or open the full record.
        {hasPdf ? " Showing records with a public PDF." : ""}
      </p>

      <ul className="space-y-2">
        {slice.map((item) => {
          const open = openSlug === item.slug;
          return (
            <li key={item.id} className="glass-card overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenSlug(open ? null : item.slug)}
                className="flex w-full items-start gap-3 px-4 py-3 text-left"
                aria-expanded={open}
              >
                <FileText className="mt-1 h-4 w-4 shrink-0 text-terracotta" />
                <span className="min-w-0 flex-1">
                  <span className="font-mono-metric text-[10px] tracking-wide text-terracotta uppercase">
                    {kindLabels[item.kind]}
                    {item.number ? ` · ${item.number}` : ""}
                    {item.year ? ` · ${item.year}` : ""}
                  </span>
                  <span className="mt-1 block font-semibold text-ink line-clamp-3">
                    {item.title}
                  </span>
                  {item.documentNumber ? (
                    <span className="mt-1 block font-mono-metric text-[10px] text-muted">
                      ELIS {item.documentNumber}
                      {item.elisNo ? ` · ${item.elisNo}` : ""}
                    </span>
                  ) : null}
                </span>
              </button>
              {open ? (
                <div className="border-t border-hairline px-4 py-3">
                  <p className="text-sm text-coconut">{item.summary}</p>
                  <p className="mt-2 text-xs text-muted">{item.status}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Link
                      href={`/legislation/${item.slug}`}
                      className="btn-pill btn-pill-primary"
                    >
                      Open record
                    </Link>
                    {item.attachments[0] ? (
                      <a
                        href={item.attachments[0]}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-pill btn-pill-ghost"
                      >
                        Open PDF
                      </a>
                    ) : null}
                  </div>
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          className="scene-chip"
          disabled={current === 0}
          onClick={() => setPage((value) => Math.max(0, value - 1))}
        >
          Previous
        </button>
        <p className="font-mono-metric text-xs text-muted">
          Page {current + 1} / {pages}
        </p>
        <button
          type="button"
          className="scene-chip"
          disabled={current >= pages - 1}
          onClick={() => setPage((value) => Math.min(pages - 1, value + 1))}
        >
          Next
        </button>
      </div>
    </div>
  );
}
