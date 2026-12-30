/**
 * Castañas waterfront references used by the Town Journey coast chapter.
 * Coordinates are WGS84. Structures are simplified visualizations, not surveys.
 *
 * Sources:
 * - Oil-depot tanks, industrial pad, Azora building, eastern pier, Guisguis pier:
 *   OpenStreetMap
 * - Parish of Niña Maria: published place coordinate 13.878592, 121.552602
 * - Community Fish Landing Center / Sitio Bacungan: 13.874764, 121.556047
 * - Depot jetty and berth: traced from the user satellite views of the Castañas
 *   tanker pier, checked against the mapped shoreline
 */

export type LatLng = { lat: number; lng: number };

export const CASTANAS_CHURCH: LatLng = { lat: 13.878592, lng: 121.552602 };
export const CASTANAS_LANDING: LatLng = { lat: 13.874764, lng: 121.556047 };
export const CASTANAS_AZORA: LatLng = { lat: 13.875437, lng: 121.55635 };
export const CASTANAS_RIVER_MOUTH: LatLng = { lat: 13.871933, lng: 121.552292 };

/** OSM storage-tank centroids at the Castañas depot, with mapped diameters in meters. */
export const CASTANAS_TANKS: Array<LatLng & { diameterM: number }> = [
  { lat: 13.878176, lng: 121.561046, diameterM: 15 },
  { lat: 13.878288, lng: 121.561141, diameterM: 8 },
  { lat: 13.87812, lng: 121.560748, diameterM: 31 },
  { lat: 13.878442, lng: 121.560533, diameterM: 31 },
  { lat: 13.878793, lng: 121.559972, diameterM: 24 },
  { lat: 13.878764, lng: 121.560314, diameterM: 33 },
  { lat: 13.879039, lng: 121.560525, diameterM: 24 },
  { lat: 13.878881, lng: 121.560983, diameterM: 9 },
  { lat: 13.878973, lng: 121.561114, diameterM: 17 },
  { lat: 13.879129, lng: 121.560887, diameterM: 31 },
  { lat: 13.878774, lng: 121.560736, diameterM: 31 },
  { lat: 13.878452, lng: 121.560958, diameterM: 31 },
  { lat: 13.878718, lng: 121.561159, diameterM: 24 },
];

/** Depot trestle from the shore to the tanker berth. */
export const CASTANAS_DEPOT_PIER: LatLng[] = [
  { lat: 13.8757, lng: 121.5602 },
  { lat: 13.87427, lng: 121.5611 },
  { lat: 13.87242, lng: 121.56216 },
  { lat: 13.87091, lng: 121.56305 },
  { lat: 13.87091, lng: 121.56353 },
];

/** Tanker berth alongside the depot pier head. */
export const CASTANAS_DEPOT_BERTH: LatLng[] = [
  { lat: 13.87091, lng: 121.56353 },
  { lat: 13.8697, lng: 121.5629 },
  { lat: 13.86833, lng: 121.56157 },
];

export const CASTANAS_TANKER: LatLng = { lat: 13.86955, lng: 121.56255 };

/** OSM pier east of the depot, toward Sariaya Beach. */
export const CASTANAS_EAST_PIER: LatLng[] = [
  { lat: 13.883631, lng: 121.570928 },
  { lat: 13.881199, lng: 121.572223 },
  { lat: 13.881098, lng: 121.572278 },
  { lat: 13.875456, lng: 121.575388 },
];

export const GUISGUIS_PIER: LatLng[] = [
  { lat: 13.854998, lng: 121.500525 },
  { lat: 13.853895, lng: 121.500913 },
];

/** Community anchors used to cluster houses along the mapped Castañas streets. */
export const CASTANAS_COMMUNITY: LatLng[] = [
  { lat: 13.878592, lng: 121.552602 },
  { lat: 13.87703, lng: 121.55305 },
  { lat: 13.87539, lng: 121.55453 },
  { lat: 13.87476, lng: 121.55605 },
  { lat: 13.8762, lng: 121.5568 },
  { lat: 13.8739, lng: 121.5548 },
  { lat: 13.8724, lng: 121.5518 },
  { lat: 13.88009, lng: 121.55264 },
  { lat: 13.87816, lng: 121.54859 },
  { lat: 13.8754, lng: 121.54779 },
];

export const CASTANAS_BOATS: LatLng[] = [
  { lat: 13.8736, lng: 121.5561 },
  { lat: 13.8729, lng: 121.5568 },
  { lat: 13.8722, lng: 121.5534 },
  { lat: 13.8716, lng: 121.5524 },
  { lat: 13.8740, lng: 121.5576 },
  { lat: 13.8708, lng: 121.5618 },
];
