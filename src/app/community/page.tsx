import type { Metadata } from "next";
import { FadeIn } from "@/components/FadeIn";
import { SectionIndex } from "@/components/SectionIndex";
import { HotlineList } from "@/components/HotlineList";
import { FareMatrix } from "@/components/FareMatrix";
import { FareEstimator } from "@/components/FareEstimator";
import { BulletinBoard } from "@/components/BulletinBoard";
import {
  governmentNote,
  localBusinesses,
} from "@/data/directory";
import { townProfile } from "@/data/heritage";
import {
  electedOfficials,
  hospitals,
  notablePeople,
  schools,
  socialAccounts,
  tourismOffice,
  townFacts,
} from "@/data/civic";
import { Store } from "lucide-react";
import Link from "next/link";
import { SanggunianBoard } from "@/components/SanggunianBoard";
import { catalogStats } from "@/data/legislation";
import { RelatedLinks } from "@/components/internal/RelatedLinks";

export const metadata: Metadata = {
  title: "Taga-Sariaya Community Hub",
  description:
    "Emergency hotlines, municipal contacts, jeepney and tricycle fares, local businesses, and community announcements for Sariaya, Quezon.",
};

function toTelHref(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("63")) return `tel:+${digits}`;
  if (digits.startsWith("0")) return `tel:+63${digits.slice(1)}`;
  return `tel:+${digits}`;
}

const quickLinks = [
  { href: "#hotlines", label: "Emergency contacts", detail: "911 and local lines" },
  { href: "#government", label: "Municipal government", detail: "Hall and offices" },
  { href: "#officials", label: "Public officials", detail: "Mayor, SB, district" },
  { href: "#tourism", label: "Tourism office", detail: "Visitor contacts" },
  { href: "#services", label: "Hospitals and schools", detail: "Health and education" },
  { href: "#fares", label: "Transportation and fares", detail: "Jeepney and tricycle" },
  { href: "#businesses", label: "Local businesses", detail: "Sourced places" },
  { href: "#bulletin", label: "Announcements", detail: "Community board" },
];

export default function CommunityPage() {
  return (
    <div className="editorial-page section-shell section-community mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <FadeIn>
        <div className="section-masthead">
          <SectionIndex index="05" label="Community" />
          <p className="mt-2 font-mono-metric text-[11px] tracking-[0.14em] text-muted uppercase">
            Civic information portal
          </p>
          <h1 className="mt-2 font-serif text-4xl text-ink sm:text-5xl">
            Taga-Sariaya Portal
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-coconut">
            Essential contacts first, then municipal offices, visitor services,
            transport, businesses, and announcements. Confirm listed numbers
            with the LGU when a notice asks you to verify.
          </p>
        </div>
      </FadeIn>

      <nav className="civic-jump mt-8" aria-label="Community directory">
        {quickLinks.map((item) => (
          <a key={item.href} href={item.href}>
            <span className="block text-sm font-semibold text-ink">{item.label}</span>
            <span className="mt-1 block text-xs text-muted">{item.detail}</span>
          </a>
        ))}
      </nav>

      <section id="hotlines" className="mt-12">
        <SectionIndex index="01" label="Emergency" />
        <h2 className="mt-2 font-serif text-3xl text-ink">
          Emergency contacts
        </h2>
        <div className="mt-6">
          <HotlineList />
        </div>
      </section>

      <section id="government" className="editorial-panel mt-12 p-5">
        <SectionIndex index="02" label="Hall" />
        <h2 className="mt-2 font-serif text-2xl text-ink">Municipal government</h2>
        <p className="mt-2 text-sm text-coconut">
          Mayor <strong>{townProfile.mayor}</strong> · Vice Mayor{" "}
          <strong>{townProfile.viceMayor}</strong>
        </p>
        <p className="mt-2 text-sm text-muted">{governmentNote}</p>
        <p className="mt-3 text-sm text-muted">
          Structure: Mayor, Vice Mayor, and Sangguniang Bayan. Income class:{" "}
          {townProfile.incomeClass}. Economy pillars:{" "}
          {townProfile.economyPillars.join("; ")}.
        </p>
        <p className="mt-3 text-sm text-coconut">{townFacts.businessAward2026}</p>
        <p className="mt-2 text-sm text-muted">{townFacts.uniqueCoast}</p>
        <p className="mt-3 text-sm text-muted">
          Municipal trunk line: {electedOfficials.mayor.phone}
        </p>
      </section>

      <section id="officials" className="mt-12">
        <SectionIndex index="03" label="Officials" />
        <h2 className="mt-2 font-serif text-3xl text-ink">Public officials</h2>
        <p className="mt-3 text-sm text-coconut">
          Representative: {electedOfficials.representative.name} ·{" "}
          {electedOfficials.representative.district}
        </p>
        <p className="mt-1 text-sm text-muted">
          Mayor email: {electedOfficials.mayor.email} · Vice Mayor email:{" "}
          {electedOfficials.viceMayor.email}
        </p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {electedOfficials.councilors.map((councilor) => (
            <li
              key={councilor.name}
              className="border border-hairline bg-card px-3 py-2 text-sm"
            >
              <span className="font-semibold text-ink">{councilor.name}</span>
              <span className="block text-xs text-muted">
                2025 ballot: {councilor.ballotName} ·{" "}
                {councilor.votes2025.toLocaleString()} votes
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <p className="text-sm text-coconut">
            Tap a Sangguniang Bayan member to open the committee desk. The
            legislative catalog holds {catalogStats().total} public records.
          </p>
          <div className="mt-4">
            <SanggunianBoard />
          </div>
          <Link
            href="/legislation"
            className="mt-4 inline-block text-sm font-semibold text-terracotta hover:underline"
          >
            Open ordinances, resolutions, and sessions →
          </Link>
        </div>
        <div className="mt-8">
          <h3 className="font-serif text-2xl text-ink">Notable Sariayahins</h3>
          <ul className="mt-3 space-y-2">
            {notablePeople.map((person) => (
              <li key={person.name} className="text-sm text-coconut">
                <span className="font-semibold text-ink">{person.name}</span> —{" "}
                {person.note}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="tourism" className="editorial-panel mt-12 p-5">
        <SectionIndex index="04" label="Tourism" />
        <h2 className="mt-2 font-serif text-2xl text-ink">Tourism office</h2>
        <p className="mt-2 text-sm text-coconut">
          {tourismOffice.name} · {tourismOffice.phone} · {tourismOffice.email}
        </p>
        <p className="mt-1 text-xs text-muted">
          {tourismOffice.address} · {tourismOffice.hours}
        </p>
        <ul className="mt-4 space-y-2">
          {socialAccounts.map((account) => (
            <li key={account.id}>
              <a
                href={account.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-terracotta hover:underline"
              >
                {account.network}: {account.label}
              </a>
              <p className="text-xs text-muted">{account.note}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="services" className="editorial-panel mt-12 p-5">
        <SectionIndex index="05" label="Services" />
        <h2 className="mt-2 font-serif text-2xl text-ink">Hospitals and schools</h2>
        <ul className="mt-3 space-y-2 text-sm text-coconut">
          {hospitals.map((hospital) => (
            <li key={hospital.id}>
              <span className="font-semibold text-ink">{hospital.name}</span>
              <span className="block text-xs text-muted">
                {hospital.address}
                {hospital.phone ? ` · ${hospital.phone}` : ""}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted">
          Districts: {schools.districts.join(" · ")}
        </p>
        <p className="mt-2 text-sm text-coconut">
          Higher education: {schools.higher.join("; ")}
        </p>
        <p className="mt-2 text-sm text-coconut">
          Secondary schools named in public lists: {schools.secondary.join("; ")}
        </p>
      </section>

      <section id="fares" className="mt-14">
        <SectionIndex index="06" label="Transport" />
        <h2 className="mt-2 font-serif text-3xl text-ink">
          Transportation and fares
        </h2>
        <div className="mt-6">
          <FareEstimator />
        </div>
        <div className="mt-10">
          <h3 className="font-serif text-2xl text-ink">Commuter fare reference</h3>
          <div className="mt-6">
            <FareMatrix />
          </div>
        </div>
      </section>

      <section id="businesses" className="mt-14">
        <div className="flex items-center gap-2">
          <Store className="h-5 w-5 text-banahaw" aria-hidden />
          <div>
            <SectionIndex index="07" label="Livelihood" />
            <h2 className="mt-1 font-serif text-3xl text-ink">
              Local businesses
            </h2>
          </div>
        </div>
        <p className="mt-2 text-sm text-muted">
          Limited to sourced places—bakery, public market, bagsakan, and resort
          operators listed on the Explore page.
        </p>
        <div className="mt-6 grid gap-0 border border-hairline md:grid-cols-2">
          {localBusinesses.map((biz) => (
            <article key={biz.id} className="border-b border-hairline p-5 md:odd:border-r">
              <p className="font-mono-metric text-[10px] tracking-wide text-terracotta uppercase">
                {biz.category}
              </p>
              <h3 className="mt-1 font-serif text-xl text-ink">{biz.name}</h3>
              <p className="mt-2 text-sm text-coconut">{biz.description}</p>
              <p className="mt-3 text-xs text-muted">{biz.address}</p>
              {biz.hours ? (
                <p className="font-mono-metric text-[10px] text-muted">
                  {biz.hours}
                </p>
              ) : null}
              {biz.phone ? (
                <a
                  href={toTelHref(biz.phone)}
                  className="mt-3 inline-block text-sm font-semibold text-terracotta hover:underline"
                >
                  {biz.phone}
                </a>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <section id="bulletin" className="mt-14">
        <SectionIndex index="08" label="Bulletin" />
        <h2 className="mt-2 font-serif text-3xl text-ink">
          Community announcements
        </h2>
        <div className="mt-6">
          <BulletinBoard />
        </div>
      </section>

      <section className="mt-14 editorial-panel p-5">
        <h2 className="text-2xl text-ink">Share a photograph or local note</h2>
        <p className="mt-3 text-sm leading-relaxed text-coconut">
          Residents can offer historical photographs, place notes, or corrections.
          This site does not publish submissions automatically. Materials are
          reviewed against public sources, licenses, and privacy before they
          appear. Do not send private family documents or photographs of people
          who have not agreed to be shown.
        </p>
        <p className="mt-3 text-sm text-coconut">
          Write to the tourism office at{" "}
          <a
            href={`mailto:${tourismOffice.email}`}
            className="font-semibold text-terracotta hover:underline"
          >
            {tourismOffice.email}
          </a>{" "}
          or call {tourismOffice.phone}. Include the place name, approximate date,
          and who holds the rights to the image.
        </p>
        <p className="mt-3 text-xs text-muted">
          Official announcements still go through Sariaya PIO and the municipal
          bulletin sources already cited on this page.
        </p>
      </section>

      <RelatedLinks
        links={[
          { href: "/history", label: "Town chronology", detail: "History" },
          { href: "/legislation", label: "Legislative catalog", detail: "Laws" },
          { href: "/barangays", label: "Barangay profiles", detail: "Communities" },
          { href: "/explore", label: "Plan a visit", detail: "Tourism" },
        ]}
      />
    </div>
  );
}
