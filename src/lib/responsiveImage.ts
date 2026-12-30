export function responsiveSrcSet(src: string) {
  if (!src.startsWith("/images/") || !/\.jpe?g$/i.test(src)) return undefined;
  const compact = src.replace(/\.jpe?g$/i, "-800.jpg");
  return `${compact} 800w, ${src} 1600w`;
}

export const defaultImageSizes =
  "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 720px";
