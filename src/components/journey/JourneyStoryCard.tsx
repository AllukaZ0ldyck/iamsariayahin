"use client";

import Link from "next/link";
import { galleryPhoto } from "@/data/gallery";

type Card = {
  kicker: string;
  title: string;
  body: string;
  href: string;
  cta: string;
  photoId?: string;
};

export function JourneyStoryCard({ card }: { card: Card }) {
  const photo = card.photoId ? galleryPhoto(card.photoId) : undefined;

  return (
    <article className="glass-card pointer-events-auto max-w-md p-4 sm:p-5 max-sm:max-h-[46svh] max-sm:overflow-y-auto">
      <p className="font-mono-metric text-[11px] tracking-[0.18em] text-terracotta uppercase">
        {card.kicker}
      </p>
      <h1 className="mt-2 text-2xl leading-[1.05] font-semibold tracking-tight text-ink sm:text-3xl">
        {card.title}
      </h1>
      <p className="mt-2 line-clamp-4 text-sm leading-relaxed text-coconut sm:line-clamp-none sm:text-[15px]">
        {card.body}
      </p>
      {photo ? (
        <figure className="mt-3 overflow-hidden rounded-xl">
          <img
            src={photo.src}
            alt={photo.alt}
            className="aspect-[16/7] w-full object-cover"
          />
          <figcaption className="mt-1 font-mono-metric text-[10px] tracking-wide text-muted">
            {photo.credit} · {photo.license}
          </figcaption>
        </figure>
      ) : null}
      <div className="mt-4 flex flex-wrap gap-2">
        <Link href={card.href} className="btn-pill btn-pill-primary">
          {card.cta}
        </Link>
        <Link href="/heritage" className="btn-pill btn-pill-ghost">
          Heritage map
        </Link>
      </div>
    </article>
  );
}
