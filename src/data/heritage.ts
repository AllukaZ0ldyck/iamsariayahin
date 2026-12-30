import type { HeritageStop, WalkingRoute, Source } from "@/types/content";
import { galleryPhoto } from "@/data/gallery";

export const profileSources: Source[] = [
  {
    label: "Municipality of Sariaya – About",
    url: "https://www.sariaya.gov.ph/2020/10/12/about-sariaya/",
  },
  {
    label: "Wikipedia – Sariaya",
    url: "https://en.wikipedia.org/wiki/Sariaya",
  },
  {
    label: "PhilAtlas – Sariaya",
    url: "https://www.philatlas.com/luzon/r04a/quezon/sariaya.html",
  },
];

export const townProfile = {
  name: "Sariaya",
  province: "Quezon",
  region: "CALABARZON",
  district: "2nd District",
  founded: 1599,
  zip: "4322",
  demonym: "Sariayahin",
  nicknames: [
    "Heritage Town of Quezon",
    "Art Deco Capital of Southern Luzon",
  ],
  motto: "Gilas Sariaya!",
  coordinates: { lat: 13.97, lng: 121.53 },
  distanceFromManilaKm: 120,
  distanceFromLucenaKm: 10,
  borders: [
    "Tayabas (northeast)",
    "Lucena City (southeast)",
    "Candelaria (west)",
    "San Juan, Batangas (southwest)",
    "Mount Banahaw (north)",
    "Tayabas Bay (south)",
  ],
  population2020: 161_868,
  population2024: 172_018,
  households: 45_059,
  registeredVoters2025: 105_746,
  incomeClass: "1st municipal income class",
  povertyIncidence2023: "3.77%",
  revenue2024Php: "₱646.3 million",
  landAreaMunicipalHa: 24_530,
  landAreaPsaKm2: 212.16,
  urbanCoreHa: 63.73,
  barangayCount: 43,
  mayor: "Marivic T. Gayeta",
  viceMayor: "Arlene M. Genove",
  representative: "David C. Suarez",
  density2024: "810.79/km²",
  elevationTownM: 139,
  sisterCity: "Santa Clarita, California",
  electricity: "Meralco",
  languages: ["Tagalog"],
  economyPillars: [
    "Coconut and copra",
    "Agriculture",
    "Coastal fishing",
    "Eco-tourism and beach resorts",
  ],
  nameOrigins: [
    {
      title: "Sadyaya river",
      text: "One account traces the name to Sadyaya, a local river remembered by elders.",
    },
    {
      title: "Saria-ya",
      text: "Another tradition tells of a woman named Saria whose reply to Spanish newcomers was heard as “Saria-ya,” later combined into Sariaya.",
    },
  ],
  siteNote:
    "iamSariayahin is a community & heritage companion for Sariayahins and visitors—tracing the story from Barangay Castañas on Tayabas Bay to Mount Banahaw’s foothills.",
  sources: profileSources,
};

export const historyTimeline = [
  {
    year: "c. 1580s–1599",
    title: "Coastal beginnings at Castañas",
    body: "Augustinian missionaries reached a Tagalog seaside settlement at present-day Barangay Castañas. Franciscans arrived on 17 April 1599 with Fr. Miguel de Linares and raised the first church of light materials, replaced in 1605.",
  },
  {
    year: "1631",
    title: "Inland relocation",
    body: "Moro pirate raids burned coastal settlements. Sariaya separated from Tayabas and moved inland for safety.",
  },
  {
    year: "1641–1743",
    title: "Lumangbayan / Tumbaga",
    body: "A third church rose around 1641. The community later sat at Lumangbayan (Old Town), associated with Tumbaga. Accounts place the collapse of Banahaw’s crater-lake wall around 1734 and a destructive 1743 earthquake that toppled the Tumbaga bell tower and forced survivors northward.",
  },
  {
    year: "1748",
    title: "Present church site",
    body: "Tradition holds that survivors carrying the Santo Cristo de Burgos image found it immovable at the present site. The barn-style Baroque church was completed in 1748 under Fr. Martin de Talavera and Fr. Joaquin Alapont.",
  },
  {
    year: "1902–1907",
    title: "Candelaria merger",
    body: "Act No. 402 merged Candelaria with Sariaya on 17 May 1902. Candelaria regained independent status on 20 September 1907.",
  },
  {
    year: "1920s–1930s",
    title: "Coconut wealth and Art Deco",
    body: "Copra prosperity funded bahay-na-bato renovations and Art Deco mansions by Juan Nakpil, Andres Luna de San Pedro, and a municipal hall by Juan Arellano.",
  },
];

export const churchCenter = { lat: 13.9636, lng: 121.5235 };

export const heritageStops: HeritageStop[] = [
  {
    id: "church",
    name: "Saint Francis of Assisi Parish Church",
    shortName: "Sariaya Church",
    category: "church",
    year: "1748 (present fabric)",
    address: "General Luna Street, Poblacion (across Rizal Park)",
    coordinates: { lat: 13.9636, lng: 121.5235 },
    illustrationId: "church",
    image: galleryPhoto("church"),
    summary:
      "Diocesan Shrine of Santo Cristo de Burgos. Barn-style Baroque church of brick and adobe; the 1922 convent was built under Fr. Policarpio Trinidad. The original tile roof was replaced with galvanized iron in 1947.",
    trivia: [
      "The Santo Cristo de Burgos image—traditionally linked to a 1703 gift associated with King Philip V—is enshrined behind the retablo and draws more local devotion than the titular patron, St. Francis of Assisi.",
      "The four-storey belfry once doubled as a lookout over fields and mountains. The old baptistery sits on the belfry’s first floor.",
      "Feast of the Exaltation of the Cross is observed every 14 September.",
      "Wikipedia lists the church as an Important Cultural Property. A 1938 historical marker from the National Research and Markers Committee remains on the façade.",
      "Later courtyard additions include a Last Supper tableau, Lourdes grotto, and the Museo ng Debosyon at Buhay (Franciscan Museum).",
    ],
    visitNote:
      "Active parish church; dress respectfully during Mass. Wikivoyage lists +63 977 083 7791 and sfapsariaya@gmail.com—confirm before calling.",
    sources: [
      {
        label: "Wikipedia – Saint Francis of Assisi Parish Church (Sariaya)",
        url: "https://en.wikipedia.org/wiki/Saint_Francis_of_Assisi_Parish_Church_(Sariaya)",
      },
      {
        label: "Wikivoyage – Sariaya",
        url: "https://en.wikivoyage.org/wiki/Sariaya",
      },
    ],
  },
  {
    id: "plaza",
    name: "Sariaya Town Plaza & Rizal Monument",
    shortName: "Town Plaza",
    category: "plaza",
    year: "1924 (Rizal monument inauguration)",
    address: "Town plaza fronting the church, Poblacion",
    coordinates: { lat: 13.96345, lng: 121.52385 },
    illustrationId: "plaza",
    image: galleryPhoto("rizal"),
    summary:
      "The plaza frames the church and holds the Rizal monument and Glorietta commissioned by Kapisanang Muling Sumilang and crafted by Eusebio Cortez, inaugurated on Rizal Day, 30 December 1924.",
    trivia: [
      "The plaza remains the gathering ground for Belenismo displays each December.",
      "It is the natural starting point for a heritage walking loop of the poblacion.",
    ],
    sources: [
      {
        label: "Waypoints – Sariaya Ancestral Houses",
        url: "https://waypoints.ph/detail_gen_wpt_sariah.html",
      },
      {
        label: "GMA News – Heritage buildings of Sariaya",
        url: "https://www.gmanetwork.com/news/lifestyle/content/476190/the-stunning-endangered-heritage-buildings-of-sariaya/story/",
      },
    ],
  },
  {
    id: "enriquez",
    name: "Governor Natalio Enriquez Ancestral House",
    shortName: "Enriquez House",
    category: "ancestral-house",
    year: "1931 (cultural-property list also cites 1932)",
    architect: "Andres Luna de San Pedro",
    address: "General Luna Street corner Rizal Street, Poblacion",
    coordinates: { lat: 13.963395, lng: 121.524412 },
    illustrationId: "enriquez",
    image: galleryPhoto("enriquez"),
    summary:
      "Twin-turret Beaux-Arts mansion designed by Juan Luna’s son for Governor Natalio Enriquez. Declared a Heritage House in 2008. A landmark roadside presence beside the church corridor.",
    trivia: [
      "Hosted Commonwealth-era visitors, including President Manuel L. Quezon.",
      "Later occupied during the Japanese wartime period.",
      "Sariaya Bread House sits nearby on Maharlika Highway corner Rizal Street.",
    ],
    visitNote:
      "Listed as vacated in travel guides—visits depend on the owner; this is not a public museum.",
    nationalHeritage: true,
    sources: [
      {
        label: "Municipality of Sariaya – Ancestral Houses",
        url: "https://www.sariaya.gov.ph/2020/09/28/agawan-festival/",
      },
      {
        label: "Wikivoyage – Sariaya",
        url: "https://en.wikivoyage.org/wiki/Sariaya",
      },
    ],
  },
  {
    id: "municipal-hall",
    name: "Old Sariaya Municipal Hall (Art Deco)",
    shortName: "Old Municipal Hall",
    category: "civic",
    year: "c. 1931",
    architect: "Juan Arellano",
    address: "Mabini Street, Poblacion",
    coordinates: { lat: 13.96277, lng: 121.52374 },
    illustrationId: "municipal-hall",
    image: galleryPhoto("municipal-hall"),
    summary:
      "Compact Art Deco municipal hall designed by Juan Arellano—the same architect linked to the Metropolitan Theater and the old Legislative Building. A cornerstone of Sariaya’s claim as Southern Luzon’s Art Deco capital.",
    trivia: [
      "Completed on 3 July 1931 under municipal president Hilarion Valderas. Daily Tribune (July 2026) describes banana-leaf and coconut motifs on the zigzag moderne façade, plus postwar wings by Federico Ilustre.",
      "The new municipal hall about a kilometre southeast was inaugurated in November 2025. The old building still holds the post office, library, RTC, and OSCA.",
      "Quezon’s provincial heritage council petitioned NCCA in May 2026 to declare the municipio a National Cultural Treasure. As of December 2026 this site has not found a confirmed declaration.",
      "LGU and DPWH plans describe a future museum and revitalized public library after restoration approvals.",
    ],
    sources: [
      {
        label: "Daily Tribune – Sariaya municipio up for national recognition",
        url: "https://tribune.net.ph/2026/07/20/memory-in-stone-sariaya-municipio-up-for-national-recognition",
      },
      {
        label: "GMA News – Heritage buildings of Sariaya",
        url: "https://www.gmanetwork.com/news/lifestyle/content/476190/the-stunning-endangered-heritage-buildings-of-sariaya/story/",
      },
      {
        label: "Waypoints – Sariaya Ancestral Houses",
        url: "https://waypoints.ph/detail_gen_wpt_sariah.html",
      },
    ],
  },
  {
    id: "gala-rodriguez",
    name: "Gala-Rodriguez Ancestral House",
    shortName: "Gala-Rodriguez House",
    category: "ancestral-house",
    year: "1935 (Wikivoyage also cites 1930)",
    architect: "Juan Nakpil (National Artist for Architecture)",
    address: "10 Bonifacio Street / Rizal and Bonifacio Streets, Poblacion",
    coordinates: { lat: 13.961951, lng: 121.524808 },
    illustrationId: "gala-rodriguez",
    image: galleryPhoto("gala-rodriguez"),
    summary:
      "Art Deco mansion commissioned by Dr. Isidro Rodriguez as a showpiece for his wife. Declared a Heritage House in 2008. One of the three nationally significant mansions of Sariaya’s coconut boom years.",
    trivia: [
      "Juan Nakpil later became National Artist for Architecture.",
      "Wartime accounts recall a Japanese officer billeted on the upper floor while the family sought refuge in the basement.",
      "Open for prearranged guided tours and events—confirm before visiting.",
      "Wikivoyage (Oct 2026) lists +63 915 092 2326, +63 915 169 7411, and plazadeshalom@yahoo.com.",
    ],
    visitNote:
      "Prearranged tours only. Confirm Wikivoyage contact numbers before travel.",
    nationalHeritage: true,
    sources: [
      {
        label: "Wikivoyage – Sariaya",
        url: "https://en.wikivoyage.org/wiki/Sariaya",
      },
      {
        label: "Municipality of Sariaya – Ancestral Houses",
        url: "https://www.sariaya.gov.ph/2020/09/28/agawan-festival/",
      },
    ],
  },
  {
    id: "villa-sariaya",
    name: "Don Catalino Rodriguez House (Villa Sariaya)",
    shortName: "Villa Sariaya",
    category: "ancestral-house",
    year: "1922 (Wikivoyage and NHCP heritage-house notes)",
    address: "Daliz Street / Rizal corner Daliz corner Quezon Avenue, Poblacion",
    coordinates: { lat: 13.96293, lng: 121.524988 },
    illustrationId: "villa-sariaya",
    image: galleryPhoto("villa-sariaya"),
    summary:
      "Oldest of the three nationally significant houses. Built for Don Catalino Rodriguez (mayor in the first decade of the 1900s) with artisans from Batangas and Pampanga. Preserved bahay-na-bato interiors with restored decorative murals.",
    trivia: [
      "Almost covers an entire block in period descriptions.",
      "A direct descendant has welcomed visitors to see restored hand-painted vegetal patterns.",
      "Witnessed friars, political meetings, Japanese occupation, and guerrilla years.",
    ],
    visitNote: "Private heritage home—arrange access with the owners before arriving.",
    nationalHeritage: true,
    sources: [
      {
        label: "Municipality of Sariaya – Ancestral Houses",
        url: "https://www.sariaya.gov.ph/2020/09/28/agawan-festival/",
      },
      {
        label: "GMA News – Heritage buildings of Sariaya",
        url: "https://www.gmanetwork.com/news/lifestyle/content/476190/the-stunning-endangered-heritage-buildings-of-sariaya/story/",
      },
    ],
  },
];

export const relatedHeritageNotes = [
  {
    name: "Emralino-Rodriguez Residence",
    note: "Another Art Deco landmark often attributed to Andres Luna de San Pedro, down the road from the municipal hall.",
    catalogId: "emralino-rodriguez-ancestral-house",
  },
  {
    name: "Doña Margarita Rodriguez House",
    note: "Shuttered philanthropist’s residence—condition remains fragile. Cultural-property notes describe Beaux-Arts fabric around the 1950s.",
    catalogId: "do-a-margarita-rodriguez-house",
  },
  {
    name: "Don Lucio Rodriguez House",
    note: "1910s ancestral house on Rizal Street, photographed on Wikimedia Commons.",
    catalogId: "don-lucio-rodriguez-house",
  },
  {
    name: "Simeon Rodriguez Townhouse (c. 1917)",
    note: "Crumbling early-20th-century townhouse whose heirs’ line died out.",
  },
  {
    name: "Tumbaga church ruins",
    note: "Remains of the early-18th-century stone church at the Lumangbayan / Tumbaga town site, abandoned after the 1743 earthquake and raids.",
    catalogId: "tumbaga-ruins",
  },
  {
    name: "Gobernadorcillo Roman Reynoso House ruins",
    note: "The mansion burned in 1944; GMA’s 2015 heritage feature recalled it as a social center of the old town.",
    catalogId: "ruins-of-gobernadorcillo-roman-reynoso-house",
  },
  {
    name: "Our Lady of Mount Carmel Seminary",
    note: "Established in 1942 by Bishop Alfredo Versoza. Notable alumni include Cardinal Ricardo Vidal and Archbishop Angel Lagdameo.",
    catalogId: "our-lady-of-mount-carmel-seminary",
  },
  {
    name: "Rizal Street heritage QR walk",
    note: "In April 2026 UP Asian Institute of Tourism assessed the Rizal Street heritage district with Herencia Sariaya and said it would help install QR codes on seven heritage houses for a walking tour and a Heritage Tourism Plan.",
  },
];

export const walkingRoute: WalkingRoute = {
  id: "poblacion-heritage-loop",
  name: "Poblacion Heritage Walking Route",
  stopIds: [
    "church",
    "plaza",
    "enriquez",
    "municipal-hall",
    "gala-rodriguez",
    "villa-sariaya",
  ],
  description:
    "A compact loop of the Heritage Zone: church and plaza, the Enriquez twin turrets, Arellano’s Art Deco hall, Nakpil’s Gala-Rodriguez mansion, and Villa Sariaya. Distances are straight-line estimates from mapped coordinates—street walking adds a little time for photo stops.",
};

export function getStopById(id: string) {
  return heritageStops.find((stop) => stop.id === id);
}

export function getRouteStops() {
  return walkingRoute.stopIds
    .map((id) => getStopById(id))
    .filter((stop): stop is HeritageStop => Boolean(stop));
}
