import type {
  BulletinItem,
  FareRow,
  Hotline,
  LocalBusiness,
  Source,
} from "@/types/content";

export const hotlines: Hotline[] = [
  {
    id: "emergency-911",
    name: "National Emergency Hotline",
    agency: "911",
    phone: "911",
    tel: "911",
    confidence: "official",
    note: "Call 911 first in any life-threatening emergency.",
    sources: [
      {
        label: "Philippine national emergency hotline",
        url: "https://www.officialgazette.gov.ph/",
      },
    ],
  },
  {
    id: "lgu-trunk",
    name: "Municipal Government Trunk Line",
    agency: "Municipality of Sariaya",
    phone: "(042) 525-8450",
    tel: "+63425258450",
    address: "Municipal Building, Poblacion 6, Sariaya, Quezon 4322",
    hours: "Monday–Friday, 8:00 AM–5:00 PM",
    confidence: "official",
    sources: [
      {
        label: "Municipality of Sariaya – Contacts",
        url: "https://www.sariaya.gov.ph/contacts/",
      },
    ],
  },
  {
    id: "mdrrmo",
    name: "Sariaya Disaster Risk Hotline (2nd District list)",
    agency: "MDRRMO / Quezon PDRRMO district listing",
    phone: "0938 443 0717",
    tel: "+639384430717",
    confidence: "official",
    note: "Published on the Quezon provincial 2nd District DRRM contact list for Sariaya.",
    sources: [
      {
        label: "Quezon Provincial Government – eServices / contacts",
        url: "https://quezon.gov.ph/eservices/",
      },
    ],
  },
  {
    id: "rhu",
    name: "Sariaya Rural Health Unit",
    agency: "RHU",
    phone: "(042) 525-8494 / 0922 843 6940",
    tel: "+63425258494",
    address: "Marichi Subdivision, Barangay 4 (Poblacion), Sariaya, Quezon",
    confidence: "listed",
    note: "Address from DOH Calabarzon RHU list; phone from a facility directory—verify before relying on it.",
    sources: [
      {
        label: "DOH Calabarzon – Rural Health Units",
        url: "https://ro4a.doh.gov.ph/rural-health-units/",
      },
      {
        label: "Healthcare Philippines – Sariaya RHU",
        url: "https://healthcarephilippines.com/directory/sariaya-rural-health-unit/",
      },
    ],
  },
  {
    id: "bfp",
    name: "Bureau of Fire Protection – Sariaya",
    agency: "BFP",
    phone: "(042) 525-8756",
    tel: "+63425258756",
    confidence: "listed",
    note: "Secondary public listing—verify with LGU or BFP before emergencies if possible; dial 911 when in doubt.",
    sources: [
      {
        label: "Public listing – Sariaya Fire Station",
        url: "https://www.sariaya.gov.ph/contacts/",
      },
    ],
  },
  {
    id: "pnp",
    name: "Sariaya Municipal Police Station",
    agency: "PNP",
    phone: "0919 730 2113",
    tel: "+639197302113",
    address: "Maharlika Highway, Sampaloc Santo Cristo area (verify on site)",
    confidence: "listed",
    note: "Secondary public listing. For emergencies, dial 911.",
    sources: [
      {
        label: "Public listing – Sariaya MPS",
        url: "https://www.ngos1.com/PH/Sariaya/613176235803605/Sariaya-Municipal-Police-Station",
      },
    ],
  },
  {
    id: "greg-hospital",
    name: "Greg Hospital–Sariaya, Inc.",
    agency: "Private hospital",
    phone: "0917 627 1482",
    tel: "+639176271482",
    address: "General Luna corner Dalitiwan Street, Sariaya",
    confidence: "listed",
    note: "Private facility listing—verify hours and admission policies.",
    sources: [
      {
        label: "Public place listing – Greg Hospital Sariaya",
        url: "https://en.wikivoyage.org/wiki/Sariaya",
      },
    ],
  },
];

export const fareMatrixNote =
  "Fares below are 2025 commuter estimates compiled from travel guides—not an official LTFRB matrix. Always confirm with the driver; festival days and night trips can cost more.";

export const fareRows: FareRow[] = [
  {
    id: "lucena-sariaya-jeep",
    route: "Lucena Grand Terminal ↔ Sariaya",
    mode: "Jeepney",
    fare: "₱25–₱35",
    notes: "Jeepneys leave when full; Lucena is the provincial transfer hub.",
  },
  {
    id: "maharlika-corridor",
    route: "Lucena – Sariaya – Candelaria – Tiaong (Maharlika Highway)",
    mode: "Jeepney / bus corridor",
    fare: "Segment fares vary",
    notes:
      "Ask for your drop-off along General Luna / Maharlika. Say “Para po” when ready to alight.",
  },
  {
    id: "tricycle-short",
    route: "Very short rides within Poblacion",
    mode: "Tricycle",
    fare: "₱15–₱20",
    notes: "Terminals near the public market and at Quezon Avenue / Magdami Street.",
  },
  {
    id: "tricycle-town",
    route: "Around town proper",
    mode: "Tricycle",
    fare: "₱30–₱50",
  },
  {
    id: "tricycle-special",
    route: "Special trip (no other passengers)",
    mode: "Tricycle",
    fare: "₱60–₱100",
    notes: "Clarify “special” vs shared fare before boarding.",
  },
];

export const localBusinesses: LocalBusiness[] = [
  {
    id: "sariaya-bread-house",
    name: "Sariaya Bread House",
    category: "Bakery / Pasalubong",
    description:
      "Bakery operating since 1982, known for pinagong and broas sold in large metal cans—classic Sariayahin pasalubong.",
    address: "Maharlika Highway corner Rizal Street, Poblacion (beside Natalio Enriquez House)",
    phone: "+63 950 343 0293",
    hours: "About 4:00 AM–5:00 PM",
    sources: [
      {
        label: "Wikivoyage – Sariaya Bread House",
        url: "https://en.wikivoyage.org/wiki/Sariaya",
      },
    ],
  },
  {
    id: "public-market",
    name: "Sariaya Public Market",
    category: "Market",
    description:
      "Daily wet and dry market for produce, snacks, and household goods—central livelihood hub of the poblacion.",
    address: "Valderas / Rizal Street area, Poblacion",
    hours: "Roughly 6:00 AM–6:30 PM daily (verify on site)",
    sources: [
      {
        label: "Wikipedia – Sariaya economy",
        url: "https://en.wikipedia.org/wiki/Sariaya",
      },
    ],
  },
  {
    id: "bagsakan",
    name: "Sentrong Pamilihan ng Produktong Agrikultura sa Quezon",
    category: "Bagsakan / farmers’ market",
    description:
      "Agricultural trading center (bagsakan) in Tumbaga—outlet for Quezon farm products and a livelihood landmark for growers.",
    address: "Tumbaga, Sariaya, Quezon",
    phone: "(042) 525-8024",
    sources: [
      {
        label: "Wikipedia – Sariaya (Sentrong Pamilihan)",
        url: "https://en.wikipedia.org/wiki/Sariaya",
      },
    ],
  },
];

export const bulletinItems: BulletinItem[] = [
  {
    id: "sample-blood",
    title: "Community blood donation drive (sample)",
    category: "health",
    summary:
      "Placeholder for RHU or Red Cross partnership drives. Replace with the next verified schedule from the LGU.",
    dateLabel: "Sample",
    sample: true,
  },
  {
    id: "sample-sports",
    title: "Inter-barangay basketball league (sample)",
    category: "sports",
    summary:
      "The town fiesta traditionally crowns a basketball final on the eve of 14 September. Use this slot for season schedules once posted by organizers.",
    dateLabel: "Sample",
    sample: true,
  },
  {
    id: "sample-youth",
    title: "Youth heritage walking volunteers (sample)",
    category: "youth",
    summary:
      "Placeholder for SK or tourism-council volunteer calls to guide visitors along the poblacion heritage loop.",
    dateLabel: "Sample",
    sample: true,
  },
  {
    id: "sample-livelihood",
    title: "Bagsakan trading hours reminder (sample)",
    category: "livelihood",
    summary:
      "Placeholder for Sentrong Pamilihan / bagsakan advisories for farmers and traders in Tumbaga.",
    dateLabel: "Sample",
    sample: true,
  },
];

export const governmentNote =
  "Mayor Marivic T. Gayeta and Vice Mayor Arlene M. Genove reflect 2025 election results reported with full precincts (partial unofficial tallies). Confirm the sitting Sangguniang Bayan roster on sariaya.gov.ph.";

export const directorySources: Source[] = [
  {
    label: "Municipality of Sariaya",
    url: "https://www.sariaya.gov.ph/",
  },
  {
    label: "Quezon Provincial Government contacts",
    url: "https://quezon.gov.ph/contact/",
  },
];
