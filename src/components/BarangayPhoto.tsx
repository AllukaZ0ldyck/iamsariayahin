import { SiteImage } from "@/components/SiteImage";
import type { BarangayPhoto as Photo } from "@/types/content";

const scopeLabel: Record<Photo["scope"], string | null> = {
  place: null,
  coast: "Tayabas Bay · barangay not named in the file",
  range: "Banahaw range · not a street view of this barangay",
  festival: "Agawan Festival in the poblacion",
};

export function BarangayPhoto({
  photo,
  compact = false,
}: {
  photo: Photo;
  compact?: boolean;
}) {
  const badge = scopeLabel[photo.scope];

  return (
    <figure className={compact ? "" : "overflow-hidden rounded-2xl border border-coconut/10 bg-card"}>
      <div className="relative">
        <SiteImage
          src={photo.src}
          alt={photo.alt}
          className={
            compact
              ? "h-36 w-full object-cover"
              : "aspect-[16/10] w-full object-cover"
          }
        />
        {badge ? (
          <span className="absolute bottom-2 left-2 max-w-[90%] rounded-sm bg-ink/80 px-2 py-1 text-[10px] leading-snug text-parchment">
            {badge}
          </span>
        ) : null}
      </div>
      {compact ? null : (
        <figcaption className="space-y-1 px-4 py-3 text-xs leading-relaxed text-muted">
          <p className="text-coconut">{photo.caption}</p>
          <p>
            Photo: {photo.credit} · {photo.license} ·{" "}
            <a
              href={photo.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-terracotta hover:underline"
            >
              Wikimedia Commons
            </a>
          </p>
        </figcaption>
      )}
    </figure>
  );
}
