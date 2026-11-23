"use client";

import dynamic from "next/dynamic";

const HeritageMap = dynamic(
  () =>
    import("@/components/HeritageMap").then((mod) => mod.HeritageMap),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[480px] items-center justify-center rounded-2xl border border-coconut/10 bg-parchment-deep text-sm text-muted">
        Loading heritage map…
      </div>
    ),
  },
);

export function HeritageMapLoader() {
  return <HeritageMap />;
}
