import type { Metadata } from "next";
import { Countdown } from "@/components/Countdown";
import { FadeIn } from "@/components/FadeIn";
import {
  agawanOverview,
  agawanTraditions,
  calendarEvents,
  delicacies,
} from "@/data/festivals";

export const metadata: Metadata = {
  title: "Agawan Festival & Cultural Calendar",
  description:
    "Guide to Sariaya’s Agawan Festival traditions, town calendar, and local delicacies including pinagong and lambanog.",
};

export default function CulturePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <FadeIn>
        <p className="text-sm font-semibold tracking-[0.18em] text-terracotta uppercase">
          Culture &amp; Festivals
        </p>
        <h1 className="mt-2 font-serif text-4xl text-ink sm:text-5xl">
          {agawanOverview.name}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-coconut">
          {agawanOverview.summary}
        </p>
        <p className="mt-3 max-w-3xl text-sm text-muted">
          {agawanOverview.etymology}
        </p>
      </FadeIn>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Countdown />
        <div className="rounded-2xl border border-coconut/10 bg-card p-6 shadow-sm">
          <h2 className="font-serif text-2xl text-ink">House decorations</h2>
          <ul className="mt-4 space-y-2">
            {agawanOverview.houseDecor.map((item) => (
              <li
                key={item}
                className="border-l-2 border-terracotta pl-3 text-sm text-coconut"
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-muted">
            Recent program pieces: {agawanOverview.recentHighlights.join(" · ")}
          </p>
        </div>
      </div>

      <section className="mt-14">
        <h2 className="font-serif text-3xl text-ink">
          Interactive guide to Agawan traditions
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {agawanTraditions.map((t) => (
            <article
              key={t.id}
              className="rounded-2xl border border-coconut/10 bg-card p-5 shadow-sm"
            >
              <h3 className="font-serif text-xl text-ink">{t.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-coconut">
                {t.summary}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="font-serif text-3xl text-ink">Town cultural calendar</h2>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Town-wide feasts with verified dates. Full barangay-fiesta calendars
          are not invented here—the data shape is ready for LGU schedules later.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {calendarEvents.map((event) => (
            <article
              key={event.id}
              className="rounded-2xl border border-coconut/10 bg-parchment-deep/40 p-5"
            >
              <p className="text-xs font-semibold tracking-wide text-terracotta uppercase">
                {event.day
                  ? new Date(2026, event.month - 1, event.day).toLocaleDateString(
                      "en-PH",
                      { month: "long", day: "numeric" },
                    )
                  : new Date(2026, event.month - 1, 1).toLocaleDateString(
                      "en-PH",
                      { month: "long" },
                    )}
                {event.recurring ? " · Annual" : ""}
              </p>
              <h3 className="mt-1 font-serif text-xl text-ink">{event.name}</h3>
              <p className="mt-2 text-sm text-coconut">{event.summary}</p>
              {event.location ? (
                <p className="mt-3 text-xs text-muted">{event.location}</p>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="font-serif text-3xl text-ink">Local delicacy guide</h2>
        <p className="mt-2 text-sm text-muted">
          Where to look for authentic Sariayahin tastes—no invented shop lists.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {delicacies.map((d) => (
            <article
              key={d.id}
              className="flex flex-col rounded-2xl border border-coconut/10 bg-card p-5 shadow-sm"
            >
              <h3 className="font-serif text-xl text-ink">{d.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-coconut">
                {d.summary}
              </p>
              <p className="mt-4 rounded-xl bg-parchment-deep px-3 py-2 text-xs text-muted">
                <span className="font-semibold text-banahaw">Where to buy: </span>
                {d.whereToFind}
              </p>
              {d.note ? (
                <p className="mt-2 text-xs font-semibold text-terracotta">
                  {d.note}
                </p>
              ) : null}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
