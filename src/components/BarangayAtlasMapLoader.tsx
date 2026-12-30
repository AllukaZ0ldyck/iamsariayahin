"use client";

import dynamic from "next/dynamic";

const BarangayAtlasMap = dynamic(
  () =>
    import("@/components/BarangayAtlasMap").then((m) => m.BarangayAtlasMap),
  {
    ssr: false,
    loading: () => (
      <div className="editorial-panel flex h-[520px] items-center justify-center text-sm text-muted">
        Loading barangay atlas…
      </div>
    ),
  },
);

export function BarangayAtlasMapLoader() {
  return <BarangayAtlasMap />;
}
