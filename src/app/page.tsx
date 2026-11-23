import Link from "next/link";
import {
  Map,
  Landmark,
  PartyPopper,
  PhoneCall,
  Mountain,
  Waves,
} from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import {
  townProfile,
  heritageStops,
  historyTimeline,
} from "@/data/heritage";
import { agawanOverview, calendarEvents } from "@/data/festivals";

const modules = [
  {
    href: "/heritage",
    title: "Walk the Heritage Zone",
    description:
      "Interactive map of the church, Art Deco mansions, and Juan Arellano’s municipal hall.",
    icon: Landmark,
  },
  {
    href: "/barangays",
    title: "Find your barangay",
    description:
      "Search and filter all 43 barangays across poblacion, upland, plains, and coast.",
    icon: Map,
  },
  {
    href: "/culture",
    title: "Count down to 15 May",
    description:
      "Agawan traditions—bagakay, kiping, pabitin—plus delicacies and the town calendar.",
    icon: PartyPopper,
  },
  {
    href: "/community",
    title: "Call for help",
    description:
      "One-tap MDRRMO, PNP, BFP, RHU, and municipal hotlines for Taga-Sariaya.",
    icon: PhoneCall,
  },
];

export default function HomePage() {
  const featured = heritageStops.filter((s) =>
    ["church", "gala-rodriguez", "enriquez", "municipal-hall"].includes(s.id),
  );
  const nextCulture = calendarEvents.find((e) => e.id === "agawan");

  return (
    <div>
      <section className="relative overflow-hidden border-b border-coconut/10 bg-[radial-gradient(circle_at_top_left,_#2f6b5233,_transparent_45%),radial-gradient(circle_at_80%_20%,_#c4622d22,_transparent_40%),linear-gradient(180deg,_#f6f1e7,_#ebe3d4)]">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.3fr_0.9fr] lg:py-20">
          <FadeIn>
            <p className="text-sm font-semibold tracking-[0.2em] text-banahaw uppercase">
              Project Kastanyas
            </p>
            <h1 className="mt-3 max-w-xl font-serif text-4xl leading-tight text-ink sm:text-5xl lg:text-6xl">
              Heritage &amp; community for{" "}
              <span className="text-terracotta">Sariaya, Quezon</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-coconut sm:text-lg">
              From Barangay Castañas on Tayabas Bay to the foothills of Mount
              Banahaw—walk Art Deco corridors, explore 43 barangays, plan a
              black-sand day trip, and keep civic hotlines one tap away.
            </p>
            <p className="mt-3 text-sm text-muted italic">
              {townProfile.motto} · {townProfile.nicknames.join(" · ")}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/heritage"
                className="rounded-full bg-banahaw px-5 py-2.5 text-sm font-semibold text-parchment hover:bg-banahaw-soft"
              >
                Open heritage map
              </Link>
              <Link
                href="/explore"
                className="rounded-full border border-coconut/20 bg-card px-5 py-2.5 text-sm font-semibold text-coconut hover:bg-parchment-deep"
              >
                Build a day-trip
              </Link>
            </div>
          </FadeIn>

          <FadeIn delay={0.1} className="grid grid-cols-2 gap-3 self-end">
            {[
              {
                label: "Population (2024)",
                value: townProfile.population2024.toLocaleString(),
              },
              {
                label: "Barangays",
                value: String(townProfile.barangayCount),
              },
              {
                label: "Present church",
                value: "1748",
              },
              {
                label: "Land area",
                value: "See note",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-coconut/10 bg-card/90 p-4 shadow-sm backdrop-blur"
              >
                <p className="text-xs tracking-wide text-muted uppercase">
                  {stat.label}
                </p>
                <p className="mt-1 font-serif text-2xl text-ink">{stat.value}</p>
              </div>
            ))}
            <p className="col-span-2 text-xs text-muted">
              Land area is reported as {townProfile.landAreaMunicipalHa.toLocaleString()}{" "}
              ha by the municipal site / Wikipedia geography text, and{" "}
              {townProfile.landAreaPsaKm2} km² by PSA / PhilAtlas. Both figures
              are shown with sources on this site.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <FadeIn>
          <h2 className="font-serif text-3xl text-ink">Start here</h2>
          <p className="mt-2 max-w-2xl text-coconut">
            Four doorways for tourists and Taga-Sariaya alike.
          </p>
        </FadeIn>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {modules.map((mod, i) => (
            <FadeIn key={mod.href} delay={i * 0.05}>
              <Link
                href={mod.href}
                className="flex h-full gap-4 rounded-2xl border border-coconut/10 bg-card p-5 shadow-sm transition hover:border-terracotta/40 hover:shadow-md"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-banahaw text-parchment">
                  <mod.icon className="h-5 w-5" aria-hidden />
                </span>
                <span>
                  <span className="block font-serif text-xl text-ink">
                    {mod.title}
                  </span>
                  <span className="mt-1 block text-sm text-muted">
                    {mod.description}
                  </span>
                </span>
              </Link>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="border-y border-coconut/10 bg-parchment-deep/40">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-serif text-3xl text-ink">Featured heritage stops</h2>
              <p className="mt-2 text-coconut">
                Nationally significant mansions and the 1748 church at the heart
                of the poblacion.
              </p>
            </div>
            <Link
              href="/heritage"
              className="text-sm font-semibold text-terracotta hover:underline"
            >
              Full walking tour →
            </Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {featured.map((stop) => (
              <article
                key={stop.id}
                className="rounded-2xl border border-coconut/10 bg-card p-4 shadow-sm"
              >
                <p className="text-xs font-semibold tracking-wide text-terracotta uppercase">
                  {stop.year}
                </p>
                <h3 className="mt-1 font-serif text-lg text-ink">
                  {stop.shortName}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm text-muted">
                  {stop.summary}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2">
        <FadeIn>
          <h2 className="font-serif text-3xl text-ink">A short history</h2>
          <ol className="mt-6 space-y-4">
            {historyTimeline.slice(0, 4).map((item) => (
              <li key={item.year} className="border-l-2 border-banahaw pl-4">
                <p className="text-xs font-semibold tracking-wide text-terracotta uppercase">
                  {item.year}
                </p>
                <p className="font-semibold text-ink">{item.title}</p>
                <p className="mt-1 text-sm text-muted">{item.body}</p>
              </li>
            ))}
          </ol>
          <Link
            href="/heritage"
            className="mt-6 inline-block text-sm font-semibold text-banahaw hover:underline"
          >
            Read the heritage notes →
          </Link>
        </FadeIn>

        <FadeIn delay={0.08}>
          <div className="rounded-2xl border border-coconut/10 bg-card p-6 shadow-sm">
            <div className="flex items-center gap-2 text-terracotta">
              <PartyPopper className="h-5 w-5" aria-hidden />
              <p className="text-sm font-semibold tracking-wide uppercase">
                Next cultural highlight
              </p>
            </div>
            <h3 className="mt-2 font-serif text-2xl text-ink">
              {agawanOverview.name}
            </h3>
            <p className="mt-1 text-sm text-muted">{agawanOverview.dateLabel}</p>
            <p className="mt-3 text-sm leading-relaxed text-coconut">
              {nextCulture?.summary ?? agawanOverview.summary}
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
              <Link
                href="/culture"
                className="rounded-xl bg-terracotta px-4 py-3 text-center font-semibold text-white hover:bg-terracotta-deep"
              >
                Culture calendar
              </Link>
              <Link
                href="/explore"
                className="rounded-xl bg-banahaw px-4 py-3 text-center font-semibold text-parchment hover:bg-banahaw-soft"
              >
                Eco-tourism
              </Link>
            </div>
            <div className="mt-6 flex gap-4 text-xs text-muted">
              <span className="inline-flex items-center gap-1">
                <Mountain className="h-3.5 w-3.5" aria-hidden /> Banahaw foothills
              </span>
              <span className="inline-flex items-center gap-1">
                <Waves className="h-3.5 w-3.5" aria-hidden /> Tayabas Bay coast
              </span>
            </div>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
