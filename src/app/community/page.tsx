import type { Metadata } from "next";
import { FadeIn } from "@/components/FadeIn";
import { HotlineList } from "@/components/HotlineList";
import { FareMatrix } from "@/components/FareMatrix";
import { BulletinBoard } from "@/components/BulletinBoard";
import {
  governmentNote,
  localBusinesses,
} from "@/data/directory";
import { townProfile } from "@/data/heritage";
import { Store } from "lucide-react";

export const metadata: Metadata = {
  title: "Taga-Sariaya Community Hub",
  description:
    "Emergency hotlines, jeepney and tricycle fare guide, local business spotlight, and community bulletin for Sariaya, Quezon.",
};

function toTelHref(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("63")) return `tel:+${digits}`;
  if (digits.startsWith("0")) return `tel:+63${digits.slice(1)}`;
  return `tel:+${digits}`;
}

export default function CommunityPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <FadeIn>
        <p className="text-sm font-semibold tracking-[0.18em] text-terracotta uppercase">
          Taga-Sariaya Portal
        </p>
        <h1 className="mt-2 font-serif text-4xl text-ink sm:text-5xl">
          Citizen &amp; community services
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-coconut">
          Practical tools for locals and visitors—hotlines, commuting tips,
          livelihood landmarks, and a bulletin board ready for LGU
          announcements.
        </p>
      </FadeIn>

      <section className="mt-10 rounded-2xl border border-coconut/10 bg-card p-5 shadow-sm">
        <h2 className="font-serif text-2xl text-ink">Municipal government</h2>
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
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-3xl text-ink">One-tap emergency hotlines</h2>
        <div className="mt-6">
          <HotlineList />
        </div>
      </section>

      <section className="mt-14">
        <h2 className="font-serif text-3xl text-ink">
          Commuter &amp; fare matrix guide
        </h2>
        <div className="mt-6">
          <FareMatrix />
        </div>
      </section>

      <section className="mt-14">
        <div className="flex items-center gap-2">
          <Store className="h-5 w-5 text-banahaw" aria-hidden />
          <h2 className="font-serif text-3xl text-ink">
            Livelihood &amp; local business spotlight
          </h2>
        </div>
        <p className="mt-2 text-sm text-muted">
          Limited to sourced places—bakery, public market, bagsakan, and resort
          operators listed on the Explore page.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {localBusinesses.map((biz) => (
            <article
              key={biz.id}
              className="rounded-2xl border border-coconut/10 bg-card p-5 shadow-sm"
            >
              <p className="text-xs font-semibold tracking-wide text-terracotta uppercase">
                {biz.category}
              </p>
              <h3 className="mt-1 font-serif text-xl text-ink">{biz.name}</h3>
              <p className="mt-2 text-sm text-coconut">{biz.description}</p>
              <p className="mt-3 text-xs text-muted">{biz.address}</p>
              {biz.hours ? (
                <p className="text-xs text-muted">{biz.hours}</p>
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

      <section className="mt-14">
        <h2 className="font-serif text-3xl text-ink">
          Community bulletin / event board
        </h2>
        <div className="mt-6">
          <BulletinBoard />
        </div>
      </section>
    </div>
  );
}
