"use client";

import dynamic from "next/dynamic";

const CatalogMap = dynamic(
  () => import("@/components/CatalogMap").then((mod) => mod.CatalogMap),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[480px] items-center justify-center rounded-2xl border border-coconut/10 bg-parchment-deep text-sm text-muted">
        Loading catalog map…
      </div>
    ),
  },
);

export function CatalogMapLoader() {
  return <CatalogMap />;
}
