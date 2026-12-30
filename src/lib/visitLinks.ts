import { resortsForBarangay } from "@/lib/placeGraph";
import type { HeritageProfile } from "@/lib/heritageProfile";
import type { RelatedLink } from "@/lib/placeGraph";

export function visitLinksForHeritage(profile: HeritageProfile): RelatedLink[] {
  const links: RelatedLink[] = [];

  if (profile.walkStop) {
    links.push({
      href: "/heritage",
      label: "Poblacion walking tour",
      detail: "Walking stop",
    });
    links.push({
      href: "/explore#itinerary",
      label: "Heritage and food day trip",
      detail: "Itinerary",
    });
  }

  if (profile.item.id === "gov-natalio-enriquez-house") {
    links.push({
      href: "/culture",
      label: "Pinagong at Sariaya Bread House",
      detail: "Nearby food stop named in the walking-tour notes",
    });
  }

  if (profile.barangay) {
    const resorts = resortsForBarangay(profile.barangay.barangay);
    for (const resort of resorts.slice(0, 3)) {
      links.push({
        href: "/explore#resorts",
        label: resort.name,
        detail: `Listed resort in ${profile.barangay.barangay.name}`,
      });
    }
    if (profile.barangay.barangay.zone === "coastal") {
      links.push({
        href: `/barangays/${profile.barangay.barangay.slug}`,
        label: `${profile.barangay.barangay.name} coastal profile`,
        detail: "Barangay",
      });
    }
    if (profile.barangay.barangay.zone === "upland") {
      links.push({
        href: "/explore",
        label: "Banahaw visitor notes",
        detail: "Foothill barangay association",
      });
    }
  }

  if (profile.item.id === "tumbaga-ruins") {
    links.push({
      href: "/history#1734-1743",
      label: "Lumangbayan / Tumbaga chronology",
      detail: "History",
    });
    links.push({
      href: "/barangays/tumbaga-1",
      label: "Tumbaga 1 profile",
      detail: "Barangay",
    });
  }

  if (profile.item.id === "saint-francis-of-assisi-parish-church") {
    links.push({
      href: "/history#1748",
      label: "1748 church chronology",
      detail: "History",
    });
    links.push({
      href: "/culture",
      label: "Parish feasts and Agawan",
      detail: "Culture",
    });
  }

  const seen = new Set<string>();
  return links.filter((link) => {
    const key = `${link.href}-${link.label}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
