"use client";

import { useState } from "react";

export function InteractiveNotes({
  items,
}: {
  items: { id: string; title: string; body: string }[];
}) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  const current = items.find((item) => item.id === active) ?? items[0];

  return (
    <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
      <div className="flex flex-col gap-2">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActive(item.id)}
            className={`rounded-2xl border px-4 py-3 text-left text-sm font-semibold ${
              active === item.id
                ? "border-ink bg-ink text-white"
                : "border-hairline bg-white/80 text-ink hover:border-terracotta"
            }`}
          >
            {item.title}
          </button>
        ))}
      </div>
      {current ? (
        <article className="glass-card p-5">
          <h3 className="text-xl text-ink">{current.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-coconut">{current.body}</p>
        </article>
      ) : null}
    </div>
  );
}
