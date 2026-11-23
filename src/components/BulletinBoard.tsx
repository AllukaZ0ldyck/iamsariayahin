import { bulletinItems } from "@/data/directory";

const categoryColors: Record<string, string> = {
  announcement: "bg-coconut/10 text-coconut",
  health: "bg-terracotta/15 text-terracotta-deep",
  sports: "bg-banahaw/15 text-banahaw",
  youth: "bg-banahaw-soft/20 text-banahaw",
  livelihood: "bg-parchment-deep text-coconut",
};

export function BulletinBoard() {
  return (
    <div className="space-y-4">
      <p className="rounded-xl border border-dashed border-coconut/25 bg-card px-4 py-3 text-sm text-muted">
        Sample board — replace with LGU posts. These cards show the layout only;
        they are not current events.
      </p>
      <ul className="grid gap-3 md:grid-cols-2">
        {bulletinItems.map((item) => (
          <li
            key={item.id}
            className="rounded-2xl border border-coconut/10 bg-card p-4 shadow-sm"
          >
            <div className="flex items-center gap-2">
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-wide uppercase ${categoryColors[item.category]}`}
              >
                {item.category}
              </span>
              {item.sample ? (
                <span className="text-[10px] font-semibold tracking-wide text-muted uppercase">
                  Sample
                </span>
              ) : null}
            </div>
            <h3 className="mt-2 font-serif text-lg text-ink">{item.title}</h3>
            <p className="mt-2 text-sm text-coconut">{item.summary}</p>
            <p className="mt-3 text-xs text-muted">{item.dateLabel}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
