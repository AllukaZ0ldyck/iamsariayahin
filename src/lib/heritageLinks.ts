export const catalogIdByStopId: Record<string, string> = {
  church: "saint-francis-of-assisi-parish-church",
  plaza: "sariaya-glorietta",
  enriquez: "gov-natalio-enriquez-house",
  "municipal-hall": "municipio-de-sariaya",
  "gala-rodriguez": "gala-rodriguez-nhi-heritage-house",
  "villa-sariaya": "don-catalino-rodriguez-house",
};

export function catalogHref(id: string) {
  return `/heritage/${id}`;
}

export function catalogIdForStop(stopId: string) {
  return catalogIdByStopId[stopId] ?? null;
}

export const visitPaths = [
  {
    href: "/heritage",
    label: "Walk the heritage zone",
    detail: "Church, plaza, and ancestral houses",
  },
  {
    href: "/culture",
    label: "Taste and feast",
    detail: "Agawan, pinagong, and the town calendar",
  },
  {
    href: "/explore#resorts",
    label: "Go to the bay",
    detail: "Black-sand resorts on the Eco-Tourism Road",
  },
  {
    href: "/explore",
    label: "Approach Banahaw carefully",
    detail: "Foothill notes and protected-area rules",
  },
  {
    href: "/history",
    label: "Read the town chronology",
    detail: "From Castañas to the present hall",
  },
  {
    href: "/community",
    label: "Use local services",
    detail: "Hotlines, fares, and the municipal desk",
  },
];
