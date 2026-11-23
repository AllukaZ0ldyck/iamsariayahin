import type { Coordinates } from "@/types/content";

const EARTH_RADIUS_KM = 6371;

function toRadians(degrees: number) {
  return (degrees * Math.PI) / 180;
}

/** Great-circle distance in kilometers between two WGS84 points. */
export function haversineKm(a: Coordinates, b: Coordinates): number {
  const dLat = toRadians(b.lat - a.lat);
  const dLng = toRadians(b.lng - a.lng);
  const lat1 = toRadians(a.lat);
  const lat2 = toRadians(b.lat);

  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;

  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(h));
}

/** Rough walking minutes at ~4.5 km/h. */
export function walkMinutes(distanceKm: number): number {
  return Math.round((distanceKm / 4.5) * 60);
}

export function formatKm(distanceKm: number): string {
  if (distanceKm < 1) {
    return `${Math.round(distanceKm * 1000)} m`;
  }
  return `${distanceKm.toFixed(1)} km`;
}

export function routeStats(points: Coordinates[]) {
  let totalKm = 0;
  for (let i = 1; i < points.length; i += 1) {
    totalKm += haversineKm(points[i - 1], points[i]);
  }
  return {
    totalKm,
    walkMinutes: walkMinutes(totalKm),
    formattedDistance: formatKm(totalKm),
  };
}
