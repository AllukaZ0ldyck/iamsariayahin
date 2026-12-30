"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { searchSite } from "@/lib/search";

export function SiteSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const hits = useMemo(() => searchSite(query), [query]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white/80 px-3 py-1.5 text-sm text-coconut hover:bg-white"
        aria-label="Search Sariaya"
      >
        <Search className="h-4 w-4" aria-hidden />
        <span className="hidden sm:inline">Search</span>
        <kbd className="hidden font-mono-metric text-[10px] text-muted md:inline">
          ⌘K
        </kbd>
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-[80] bg-ink/40 p-4 sm:p-10"
          role="dialog"
          aria-modal="true"
          aria-label="Search iamSariayahin"
          onClick={() => setOpen(false)}
        >
          <div
            className="glass-card mx-auto max-w-xl overflow-hidden"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center gap-2 border-b border-hairline px-3">
              <Search className="h-4 w-4 text-muted" aria-hidden />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search barangays, ordinances, festivals, hotlines…"
                className="w-full bg-transparent py-3 text-base outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1 text-muted"
                aria-label="Close search"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <ul className="max-h-[60vh] overflow-auto">
              {query.trim().length < 2 ? (
                <li className="px-4 py-6 text-sm text-muted">
                  Type at least two letters. Try “Agawan”, “Castañas”, or
                  “pinagong”.
                </li>
              ) : hits.length === 0 ? (
                <li className="px-4 py-6 text-sm text-muted">No matches.</li>
              ) : (
                hits.map((hit) => (
                  <li key={hit.id} className="border-b border-hairline last:border-b-0">
                    <Link
                      href={hit.href}
                      onClick={() => setOpen(false)}
                      className="block px-4 py-3 hover:bg-parchment-deep/60"
                    >
                      <p className="font-mono-metric text-[10px] tracking-wide text-terracotta uppercase">
                        {hit.kind}
                      </p>
                      <p className="font-semibold text-ink">{hit.title}</p>
                      <p className="line-clamp-2 text-xs text-muted">
                        {hit.snippet}
                      </p>
                    </Link>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      ) : null}
    </>
  );
}
