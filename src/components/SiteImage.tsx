import { defaultImageSizes, responsiveSrcSet } from "@/lib/responsiveImage";

export function SiteImage({
  src,
  alt,
  className,
  priority = false,
  sizes = defaultImageSizes,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <img
      src={src}
      srcSet={responsiveSrcSet(src)}
      sizes={sizes}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={className}
    />
  );
}
