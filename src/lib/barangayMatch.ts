import type { Barangay } from "@/types/content";

/** Normalize GeoJSON / PSA names to match our slug directory. */
export function normalizeBarangayName(name: string): string {
  return name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\(poblacion\)/g, "")
    .replace(/\bbarangay\b/g, "brgy")
    .replace(/\bii\b/g, "2")
    .replace(/\bi\b/g, "1")
    .replace(/[^a-z0-9]+/g, "")
    .trim();
}

const aliases: Record<string, string> = {
  [normalizeBarangayName("Mamala I")]: "mamala-1",
  [normalizeBarangayName("Mamala II")]: "mamala-2",
  [normalizeBarangayName("Manggalang-Bantilan")]: "manggalang-bantilan",
  [normalizeBarangayName("Manggalang-Kiling")]: "manggalang-kiling",
  [normalizeBarangayName("Manggalang Tulo-tulo")]: "manggalang-tulo-tulo",
  [normalizeBarangayName("Talaanpantoc")]: "talaan-pantoc",
  [normalizeBarangayName("Pantoc")]: "talaan-pantoc",
  [normalizeBarangayName("Brgy Pantoc")]: "talaan-pantoc",
  [normalizeBarangayName("Brgy. Pantoc")]: "talaan-pantoc",
  [normalizeBarangayName("Barangay 1")]: "barangay-1",
  [normalizeBarangayName("Barangay 2")]: "barangay-2",
  [normalizeBarangayName("Barangay 3")]: "barangay-3",
  [normalizeBarangayName("Barangay 4")]: "barangay-4",
  [normalizeBarangayName("Barangay 5")]: "barangay-5",
  [normalizeBarangayName("Barangay 6")]: "barangay-6",
};

export function matchBarangay(
  geoName: string,
  barangays: Barangay[],
): Barangay | undefined {
  const key = normalizeBarangayName(geoName);
  const aliasSlug = aliases[key];
  if (aliasSlug) {
    return barangays.find((b) => b.slug === aliasSlug);
  }
  return barangays.find(
    (b) => normalizeBarangayName(b.name) === key || b.slug === key,
  );
}
