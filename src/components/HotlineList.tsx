import { hotlines } from "@/data/directory";
import { Phone } from "lucide-react";

const confidenceLabel = {
  official: "Official listing",
  listed: "Verify before use",
  estimate: "Estimate",
} as const;

export function HotlineList() {
  return (
    <div className="space-y-3">
      <p className="rounded-sm border border-hairline bg-terracotta/10 px-4 py-3 text-sm text-coconut">
        In a life-threatening emergency, dial <strong>911</strong> first. Other
        numbers carry a confidence label—listed contacts should be verified with
        the LGU when possible.
      </p>
      <ul className="grid gap-0 border border-hairline sm:grid-cols-2">
        {hotlines.map((h) => (
          <li
            key={h.id}
            className="border-b border-hairline p-4 sm:odd:border-r last:border-b-0 sm:[&:nth-last-child(-n+2)]:border-b-0"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-semibold tracking-wide text-muted uppercase">
                  {h.agency}
                </p>
                <h3 className="mt-0.5 font-serif text-lg text-ink">{h.name}</h3>
              </div>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-wide uppercase ${
                  h.confidence === "official"
                    ? "bg-banahaw/15 text-banahaw"
                    : "bg-parchment-deep text-muted"
                }`}
              >
                {confidenceLabel[h.confidence]}
              </span>
            </div>
            <a
              href={`tel:${h.tel}`}
              className="mt-3 inline-flex items-center gap-2 rounded-sm bg-terracotta px-4 py-2 font-mono-metric text-sm font-semibold text-white hover:bg-terracotta-deep"
            >
              <Phone className="h-4 w-4" aria-hidden />
              {h.phone}
            </a>
            {h.address ? (
              <p className="mt-2 text-xs text-muted">{h.address}</p>
            ) : null}
            {h.hours ? (
              <p className="text-xs text-muted">{h.hours}</p>
            ) : null}
            {h.note ? (
              <p className="mt-2 text-xs text-coconut">{h.note}</p>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
