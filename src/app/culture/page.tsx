import type { Metadata } from "next";
import { Countdown } from "@/components/Countdown";
import { FadeIn } from "@/components/FadeIn";
import { SectionIndex } from "@/components/SectionIndex";
import { AgawanWalkthrough } from "@/components/AgawanWalkthrough";
import { CultureCalendar } from "@/components/CultureCalendar";
import { DelicacyExplorer } from "@/components/DelicacyExplorer";
import { agawanOverview } from "@/data/festivals";
import { galleryPhoto } from "@/data/gallery";
import { RelatedLinks } from "@/components/internal/RelatedLinks";
import { SiteImage } from "@/components/SiteImage";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Agawan Festival & Cultural Calendar",
  description:
    "Guide to Sariaya’s Agawan Festival traditions, town calendar, and local delicacies including pinagong and lambanog.",
};

export default function CulturePage() {
  const bagakay = galleryPhoto("bagakay");
  const kiping = galleryPhoto("kiping");

  return (
    <div className="editorial-page section-shell section-culture mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <FadeIn>
        <div className="section-masthead">
        <SectionIndex index="03" label="Culture" />
        <p className="mt-2 font-mono-metric text-[11px] tracking-[0.14em] text-muted uppercase">
          Cultural magazine and festival experience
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
        </div>
      </FadeIn>

      {bagakay ? (
        <figure className="editorial-panel magazine-cover mt-8 overflow-hidden">
          <SiteImage
            src={bagakay.src}
            alt={bagakay.alt}
            className="aspect-[21/9] w-full object-cover"
            sizes="(max-width: 1024px) 100vw, 1100px"
          />
          <figcaption className="px-4 py-3 text-xs text-muted">
            <span className="photo-kind mb-1 block">Festival photograph</span>
            {bagakay.caption} · {bagakay.credit} · {bagakay.license}
          </figcaption>
        </figure>
      ) : null}

      {kiping ? (
        <figure className="editorial-panel mt-4 overflow-hidden">
          <SiteImage
            src={kiping.src}
            alt={kiping.alt}
            className="aspect-[21/9] w-full object-cover"
            sizes="(max-width: 1024px) 100vw, 1100px"
          />
          <figcaption className="px-4 py-3 text-xs text-muted">
            <span className="photo-kind mb-1 block">Food photograph</span>
            {kiping.caption} · {kiping.credit} · {kiping.license}. Kiping is the
            rice-wafer craft hung during Quezon harvest festivals, including
            Agawan.
          </figcaption>
        </figure>
      ) : null}

      <div id="countdown" className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Countdown />
        <div className="editorial-panel p-6">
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
          {agawanOverview.yearNotes?.map((note) => (
            <p
              key={note.year}
              className="mt-3 rounded-sm bg-parchment-deep px-3 py-2 text-sm text-coconut"
            >
              {note.year}: {note.text}
            </p>
          ))}
        </div>
      </div>

      <section id="walkthrough" className="mt-14">
        <AgawanWalkthrough />
      </section>

      <section id="calendar" className="mt-14">
        <h2 className="font-serif text-3xl text-ink">Town cultural calendar</h2>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Tap a month. Town-wide feasts use verified dates. Full barangay-fiesta
          calendars are not invented here.
        </p>
        <div className="mt-6">
          <CultureCalendar />
        </div>
      </section>

      <section className="mt-14">
        <h2 className="font-serif text-3xl text-ink">Local delicacy guide</h2>
        <p className="mt-2 text-sm text-muted">
          Choose a taste. Shop lists stay limited to sourced places.
        </p>
        <div className="mt-6">
          <DelicacyExplorer />
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl text-ink">Where culture meets the visit</h2>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Festival streets sit in the heritage zone. Food stops, the walking
          tour, and a day-trip plan are one hop away.
        </p>
        <p className="mt-4 flex flex-wrap gap-3 text-sm">
          <Link href="/heritage" className="font-semibold text-terracotta hover:underline">
            Heritage walk
          </Link>
          <Link href="/history" className="font-semibold text-terracotta hover:underline">
            Why Agawan was named
          </Link>
          <Link href="/explore#itinerary" className="font-semibold text-terracotta hover:underline">
            Heritage and food itinerary
          </Link>
        </p>
      </section>

      <RelatedLinks
        links={[
          { href: "/heritage", label: "Poblacion heritage walk", detail: "Heritage" },
          { href: "/history", label: "Town chronology", detail: "History" },
          { href: "/explore#itinerary", label: "Build a food-and-heritage day", detail: "Visit" },
          { href: "/discover#gallery", label: "Festival photographs", detail: "Gallery" },
        ]}
      />
    </div>
  );
}
