import Link from "next/link";
import { castanasChapter } from "@/data/castanas";

export function CastanasChapter() {
  return (
    <section className="editorial-panel mt-8 overflow-hidden">
      <div className="border-b border-hairline px-5 py-4">
        <p className="section-index">{castanasChapter.kicker}</p>
        <h2 className="mt-1 text-3xl text-ink">{castanasChapter.title}</h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-coconut">
          {castanasChapter.lead}
        </p>
      </div>
      <div className="grid gap-0 md:grid-cols-2">
        {castanasChapter.beats.map((beat) => (
          <article
            key={beat.title}
            className="border-b border-hairline p-5 md:odd:border-r"
          >
            <h3 className="text-lg text-ink">{beat.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-coconut">{beat.body}</p>
          </article>
        ))}
      </div>
      <div className="flex flex-wrap gap-3 px-5 py-4">
        <Link href="/heritage" className="btn-pill btn-pill-ghost">
          Inland heritage walk
        </Link>
        <Link href="/legislation" className="btn-pill btn-pill-primary">
          Coastal ordinances
        </Link>
      </div>
    </section>
  );
}
