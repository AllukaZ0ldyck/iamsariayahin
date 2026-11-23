import type {
  EcoGuideline,
  ItineraryTemplate,
  Resort,
  Source,
} from "@/types/content";

export const resorts: Resort[] = [
  {
    id: "monte-vista",
    name: "Monte Vista Beach Resort",
    barangay: "Bignay 2",
    tags: ["day-tour", "overnight", "pool", "beachfront"],
    amenities: ["Beach access", "Pools", "Day tour & overnight options"],
    directions:
      "From Maharlika Highway, take the Quezon Eco-Tourism Road (Route 422) south toward Tayabas Bay; follow resort signs into Bignay 2.",
    phone: "+63 963 637 1129",
    note: "Part of the Monte Vista brand known from Pansol, Laguna. Black volcanic sand beaches.",
    sources: [
      {
        label: "Wikivoyage – Sariaya",
        url: "https://en.wikivoyage.org/wiki/Sariaya",
      },
    ],
  },
  {
    id: "villa-del-prado",
    name: "Villa del Prado Resort",
    barangay: "Bignay 2",
    tags: ["day-tour", "overnight", "beachfront"],
    amenities: ["Beachfront", "Cottages / overnight stays"],
    directions:
      "Follow Eco-Tourism Road signs into Bignay; Villa del Prado is among the established Bignay resort cluster.",
    phone: "+63 922 898 1899",
    sources: [
      {
        label: "Wikivoyage – Sariaya",
        url: "https://en.wikivoyage.org/wiki/Sariaya",
      },
    ],
  },
  {
    id: "paraiso",
    name: "Paraiso Beach Resort",
    barangay: "Guisguis Talon",
    tags: ["day-tour", "overnight", "beachfront"],
    amenities: ["Beachfront", "Day & overnight"],
    directions:
      "Eco-Tourism Road to Guisguis; watch for Paraiso Beach Resort signs.",
    phone: "(042) 421-4573",
    sources: [
      {
        label: "Paraiso Beach Resort",
        url: "http://paraisobeachresort.com/paraiso-beach-resort-rates.html",
      },
    ],
  },
  {
    id: "dalampasigan",
    name: "Dalampasigan Beach Resort",
    barangay: "Guisguis Talon",
    tags: ["day-tour", "overnight", "pool", "beachfront"],
    amenities: ["Beach", "Pool"],
    directions: "Guisguis coastal strip via Eco-Tourism Road.",
    sources: [
      {
        label: "Waypoints – Quezon beach resorts",
        url: "https://waypoints.ph/resorts_list_categ_BCR_provcode_QZN_townfilter_all.html",
      },
    ],
  },
  {
    id: "casador",
    name: "CasadoR Beach Resort",
    barangay: "Talaan Aplaya",
    tags: ["day-tour", "overnight", "beachfront"],
    amenities: ["Beachfront", "Rustic cottages"],
    directions:
      "Eco-Tourism Road toward Talaan Aplaya; Sitio Kanluran area.",
    phone: "0969 373 4908",
    sources: [
      {
        label: "Wander Era – Beach resorts in Sariaya",
        url: "https://wanderera.com/beach-resort-in-sariaya-quezon/",
      },
    ],
  },
  {
    id: "blue-bay",
    name: "Blue Bay Waters",
    barangay: "Bignay 2",
    tags: ["day-tour", "overnight", "beachfront"],
    amenities: ["Beachfront"],
    directions: "Bignay 2 coastal cluster via Eco-Tourism Road.",
    sources: [
      {
        label: "Waypoints – Quezon beach resorts",
        url: "https://waypoints.ph/resorts_list_categ_BCR_provcode_QZN_townfilter_all.html",
      },
    ],
  },
  {
    id: "dream-beach",
    name: "Dream Beach Resort",
    barangay: "Guisguis Talon",
    tags: ["day-tour", "overnight", "beachfront"],
    amenities: ["Cottages", "Beachfront"],
    directions: "Sitio Silangan, Guisguis Talon via Eco-Tourism Road.",
    phone: "0945 617 9219",
    sources: [
      {
        label: "Wander Era – Beach resorts in Sariaya",
        url: "https://wanderera.com/beach-resort-in-sariaya-quezon/",
      },
    ],
  },
  {
    id: "beachwood",
    name: "Beachwood Resort",
    barangay: "Coastal Sariaya (verify barangay on booking)",
    tags: ["day-tour", "overnight", "beachfront"],
    amenities: ["Beachfront"],
    directions:
      "Listed among Sariaya’s Tayabas Bay resorts—confirm exact sitio when booking.",
    sources: [
      {
        label: "Waypoints – Quezon beach resorts",
        url: "https://waypoints.ph/resorts_list_categ_BCR_provcode_QZN_townfilter_all.html",
      },
    ],
  },
];

export const beachIntro = {
  title: "Tayabas Bay black-sand coast",
  body: "Sariaya’s resort belt stretches across coastal barangays such as Guisguis, Bignay, Talaan Aplaya, and Castañas. Sand is black volcanic material—travel photos sometimes imply white sand, so set expectations accordingly. Access improved with the Quezon Eco-Tourism Road (Route 422) branching from Maharlika Highway.",
};

export const banahawOverview = {
  title: "Mount Banahaw eco-guidelines",
  body: "Mount Banahaw is a sacred bundok-dambana and part of the Mounts Banahaw–San Cristobal Protected Landscape (about 10,901 hectares). Sariaya occupies the southern foothills—the only Banahaw town in Quezon and Laguna with a sea coast. The breached crater wall on the Sariaya side is tied to the 18th-century flood that destroyed Lumangbayan.",
  lucbanNote:
    "Mount Banahaw de Lucban (jump-off at Barangay Ayuti, Lucban) is a separate summit trail from the Lucban side—not a turn-by-turn guide published here.",
  sources: [
    {
      label: "Municipality of Sariaya – Mt. Banahaw",
      url: "https://www.sariaya.gov.ph/2020/09/29/mt-banahaw/",
    },
    {
      label: "Wikivoyage – Sariaya (Mount Banahaw)",
      url: "https://en.wikivoyage.org/wiki/Sariaya",
    },
  ] as Source[],
};

export const ecoGuidelines: EcoGuideline[] = [
  {
    id: "permit",
    title: "Permits & local rules",
    body: "Obtain required permits from the protected-area office and follow barangay / LGU advisories. Trail status changes with weather and conservation orders—never assume an open summit.",
  },
  {
    id: "guide",
    title: "Hire a local guide",
    body: "Use accredited local guides for foothill walks or any climb. This site does not publish assault itineraries or GPS tracks for Banahaw’s closed or restricted zones.",
  },
  {
    id: "respect",
    title: "Sacred mountain etiquette",
    body: "Banahaw is a pilgrimage landscape. Dress modestly at shrines, keep voices low, and do not disturb ritual spaces or leave offerings that pollute the forest.",
  },
  {
    id: "lnt",
    title: "Leave no trace",
    body: "Pack out all trash, stay on established paths, protect water sources, and leave flora and fauna undisturbed. Night hiking and open fires are restricted unless expressly allowed.",
  },
  {
    id: "closures",
    title: "Respect closures",
    body: "Inner Banahaw sanctuary areas have faced long climbing bans for watershed and biodiversity protection. Obey DENR and protected-landscape closure orders without exception.",
  },
];

export const itineraryTemplates: ItineraryTemplate[] = [
  {
    vibe: "heritage-food",
    label: "Heritage & Food",
    blurb:
      "Walk the Art Deco and bahay-na-bato core, then taste pinagong and market snacks before an early evening jeep home.",
    stops: [
      {
        time: "8:00 AM",
        title: "St. Francis of Assisi Church & Plaza",
        detail:
          "Start at the 1748 church and Rizal plaza. Note the Santo Cristo de Burgos shrine and the 1924 Glorietta.",
      },
      {
        time: "9:00 AM",
        title: "Natalio Enriquez House viewpoint",
        detail:
          "View the 1931 Luna de San Pedro twin-turret mansion from the street. Interior visits depend on the owner.",
      },
      {
        time: "9:30 AM",
        title: "Gala-Rodriguez House (by appointment)",
        detail:
          "Juan Nakpil’s 1935 Art Deco mansion—prearrange a guided tour before you go.",
      },
      {
        time: "11:00 AM",
        title: "Pinagong at Sariaya Bread House",
        detail:
          "Maharlika corner Rizal—dip turtle-shaped pinagong in coffee. Add broas for pasalubong.",
      },
      {
        time: "12:00 NN",
        title: "Public market lunch & stroll",
        detail:
          "Sample tamales or kakanin if available; walk past the Arellano Art Deco municipal hall.",
      },
      {
        time: "2:00 PM",
        title: "Villa Sariaya / heritage corridor",
        detail:
          "If owners allow, visit Don Catalino Rodriguez’s bahay-na-bato; otherwise continue the street-level photo walk.",
      },
      {
        time: "4:00 PM",
        title: "Jeepney back via Lucena Grand Terminal",
        detail: "Catch a Lucena-bound jeep along Maharlika for Manila or provincial transfers.",
      },
    ],
  },
  {
    vibe: "beach-chill",
    label: "Beach & Chill",
    blurb:
      "Morning pasalubong stop, then a black-sand afternoon on the Eco-Tourism Road coastal strip.",
    stops: [
      {
        time: "8:30 AM",
        title: "Quick church blessing & coffee",
        detail: "Short stop at the plaza corridor, then pinagong to go.",
      },
      {
        time: "10:00 AM",
        title: "Drive or tricycle to Eco-Tourism Road",
        detail:
          "Leave Maharlika Highway for Route 422 toward Guisguis, Bignay, or Talaan Aplaya.",
      },
      {
        time: "11:00 AM",
        title: "Day-tour resort check-in",
        detail:
          "Pick Monte Vista, Paraiso, Villa del Prado, CasadoR, or another listed resort. Expect black sand and cottage/pool tags.",
      },
      {
        time: "12:30 PM",
        title: "Lunch by the bay",
        detail: "Resort restaurant or packed lunch—confirm kitchen hours when booking.",
      },
      {
        time: "3:00 PM",
        title: "Swim, hammock, sunset prep",
        detail: "Tayabas Bay afternoons are for rest; bring reef-safe sunscreen and cash.",
      },
      {
        time: "5:30 PM",
        title: "Return to highway",
        detail: "Allow buffer for Eco-Tourism Road traffic before catching a jeep or private ride north.",
      },
    ],
  },
  {
    vibe: "nature-pilgrimage",
    label: "Nature & Pilgrimage",
    blurb:
      "A respectful foothill day oriented to Banahaw’s sacred landscape—no summit assault scripted here.",
    stops: [
      {
        time: "6:30 AM",
        title: "Early Mass or quiet prayer at the church",
        detail:
          "Begin with the Santo Cristo de Burgos shrine. Dress modestly for any pilgrimage stop later.",
      },
      {
        time: "8:00 AM",
        title: "Confirm permits & guide",
        detail:
          "Coordinate with LGU / protected-area contacts and a local guide. Do not enter closed sanctuary zones.",
      },
      {
        time: "9:30 AM",
        title: "Foothill barangay approach",
        detail:
          "Travel toward Concepcion Banahaw or Sampaloc Bogon foothills only on allowed roads and with local advice.",
      },
      {
        time: "11:00 AM",
        title: "Guided nature / viewpoint walk",
        detail:
          "Stay on permitted paths. This itinerary intentionally omits summit timings and GPS tracks.",
      },
      {
        time: "1:00 PM",
        title: "Simple packed lunch",
        detail: "Pack out every scrap. Protect springs and forest litter.",
      },
      {
        time: "3:00 PM",
        title: "Return to poblacion",
        detail:
          "Descend while daylight remains. Optional quiet thanksgiving stop at the church before departure.",
      },
    ],
  },
];
