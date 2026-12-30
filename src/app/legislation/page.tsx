import type { Metadata } from "next";
import { FadeIn } from "@/components/FadeIn";
import { SectionIndex } from "@/components/SectionIndex";
import { LegislativeExplorer } from "@/components/LegislativeExplorer";
import { SessionTimeline } from "@/components/SessionTimeline";
import { SanggunianBoard } from "@/components/SanggunianBoard";
import { TruckBanClock } from "@/components/TruckBanClock";
import { LegislativeProcess } from "@/components/LegislativeProcess";
import { CertifiedCopyDesk } from "@/components/CertifiedCopyDesk";
import {
  catalogStats,
  legislationSources,
  sanggunianOffice,
} from "@/data/legislation";
import { LegislationAuditNotes } from "@/components/LegislationAuditNotes";

export const metadata: Metadata = {
  title: "Legislative Information System",
  description:
    "Search Sariaya ordinances, kautusan, resolutions, appropriations, executive orders, and Sangguniang Bayan sessions.",
};

export default function LegislationPage() {
  const stats = catalogStats();

  return (
    <div className="editorial-page section-shell section-legislation mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <FadeIn>
        <div className="section-masthead">
        <SectionIndex index="07" label="Legislation" />
        <p className="mt-2 font-mono-metric text-[11px] tracking-[0.14em] text-muted uppercase">
          Public-record discovery system
        </p>
        <h1 className="mt-2 text-4xl text-ink sm:text-5xl">
          Sangguniang Bayan information system
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-coconut">
          A public catalog of Sariaya ordinances, kautusan, resolutions,
          appropriations, executive orders, and the sessions that produced them.
          The municipal site was unavailable during the December 2026 research
          pass, so this page compiles Quezon ELIS, NARO, published PDFs, session
          reports, and news. It is a finding aid, not a certified copy.
        </p>
        <p className="mt-3 text-sm text-muted">
          {stats.total} records · {stats.ordinances} ordinances and codes ·{" "}
          {stats.resolutions} resolutions · {stats.sessions} dated sittings ·{" "}
          {sanggunianOffice.phone}
        </p>
        </div>
      </FadeIn>

      <section id="catalog" className="mt-10">
        <h2 className="text-3xl text-ink">Search the catalog</h2>
        <div className="mt-6">
          <LegislativeExplorer />
        </div>
      </section>

      <LegislationAuditNotes />

      <section id="sessions" className="mt-14">
        <h2 className="text-3xl text-ink">Sessions and sittings</h2>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Only sittings with a public date or session number are listed. Missing
          agendas stay blank.
        </p>
        <div className="mt-6">
          <SessionTimeline />
        </div>
      </section>

      <section id="sanggunian" className="mt-14">
        <h2 className="text-3xl text-ink">Sangguniang Bayan desk</h2>
        <p className="mt-2 text-sm text-muted">
          Tap a member to see committee assignments from the municipal SB page.
        </p>
        <div className="mt-6">
          <SanggunianBoard />
        </div>
      </section>

      <section id="truck-ban" className="mt-14 grid gap-6 lg:grid-cols-2">
        <TruckBanClock />
        <LegislativeProcess />
      </section>

      <section id="copies" className="mt-14">
        <CertifiedCopyDesk />
      </section>

      <section className="mt-14">
        <h2 className="text-xl text-ink">Primary sources</h2>
        <ul className="mt-3 space-y-1 text-sm">
          {legislationSources.map((source) => (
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
        <p className="mt-4 text-xs text-muted">{sanggunianOffice.note}</p>
      </section>
    </div>
  );
}
