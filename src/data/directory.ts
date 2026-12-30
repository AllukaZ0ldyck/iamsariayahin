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
    phone: "(042) 525-8756 / (042) 785-1240",
    tel: "+63425258756",
    address: "General Luna Street corner Captain Aguas Street, Sariaya",
    confidence: "listed",
    note: "BFP Sariaya Fire Station’s public page (Nov 2026 posts) lists GTSi (042) 525-8756, PLDT (042) 785-1240, Globe/TM 0967 413 0263, and Smart/TNT 0960 375 7805. Dial 911 when in doubt.",
    sources: [
      {
        label: "BFP R4A Sariaya Fire Station public page",
        url: "https://www.govern1.com/PH/Sariaya/246922088512303/BFP-R4A-Sariaya-Fire-Station",
      },
    ],
  },
  {
    id: "mdrrmo-listed",
    name: "MDRRMO Sariaya (app listing)",
    agency: "MDRRMO",
    phone: "0919 911 2793 / 0938 166 6968",
    tel: "+639199112793",
    confidence: "listed",
    note: "Published on the ResQRoute LGU disaster app as MDRRMO Sariaya numbers. Confirm with the municipal trunk line or PIO if they do not connect.",
    sources: [
      {
        label: "ResQRoute – MDRRMO Sariaya hotlines",
        url: "https://resqroute.xyz/",
      },
    ],
  },
  {
    id: "tourism-office",
    name: "Sariaya Tourism, Culture and the Arts Office",
    agency: "Tourism",
    phone: "(042) 322-4620",
    tel: "+63423224620",
    address: "Mabini Street, Poblacion 6, Sariaya, Quezon 4322",
    hours: "Monday–Friday, 8:00 AM–5:00 PM",
    confidence: "listed",
    note: "Wikivoyage listing updated November 2026; email lgutourismsariaya@gmail.com.",
    sources: [
      {
        label: "Wikivoyage – Sariaya",
        url: "https://en.wikivoyage.org/wiki/Sariaya",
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
    address: "General Luna Street, Barangay Poblacion 1, Sariaya",
    confidence: "listed",
    note: "Private facility listing—verify hours and admission policies.",
    sources: [
      {
        label: "Wikipedia – Sariaya healthcare",
        url: "https://en.wikipedia.org/wiki/Sariaya",
      },
    ],
  },
  {
    id: "ace-hospital",
    name: "ACE Medical Center – Sariaya",
    agency: "Private hospital",
    phone: "+63 917 133 5033",
    tel: "+639171335033",
    address: "Maharlika Highway, Barangay Gibanga, Sariaya",
    confidence: "listed",
    note: "Wikivoyage listing updated December 2026. Wikipedia also names Soler General Hospital on Mabini Street, Poblacion 6.",
    sources: [
      {
        label: "Wikivoyage – Sariaya",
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
    notes:
      "Jeepneys leave when full; Lucena is the provincial transfer hub. Wikivoyage (May 2026) lists about ₱14 for some Lucena bus hops—confirm on the day.",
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
    id: "agri-tiangge",
    name: "Sariaya Agri-Trading Center tiangge",
    category: "Farmers’ market / pasalubong",
    description:
      "Public tiangge opened 17 July 2026 for vegetables, fruit, Sariaya lambanog, and vinegar. Municipal notice: Fridays and Sundays from 7:00 AM.",
    address: "Barangay Sampaloc 2, near the new municipal complex",
    hours: "Friday and Sunday, from 7:00 AM",
    sources: [
      {
        label: "Municipality of Sariaya – Agri-Trading Center tiangge",
        url: "https://www.sariaya.gov.ph/2026/07/21/pagbubukas-ng-tiangge-sa-sariaya-agri-trading-center-facilities/",
      },
    ],
  },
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
    id: "business-award-2026",
    title: "Highest business retention award",
    category: "livelihood",
    summary:
      "The municipal site reported that Sariaya won Highest Business Retention Rate and was a distinguished finalist for Most New Registered Businesses at the Quezon Business Excellence Awards on 9 November 2026.",
    dateLabel: "9 November 2026",
    sample: false,
    href: "https://www.sariaya.gov.ph/2026/11/12/local-government-unit-with-highest-business-retention-rate/",
    sourceLabel: "sariaya.gov.ph",
  },
  {
    id: "fiesta-fashion-2026",
    title: "Town Fiesta fashion and buli-niyog wear",
    category: "announcement",
    summary:
      "Sariaya Town Fiesta 2026 featured a Cultural Fashion Show on 10 September and a Kasuotang Yari sa Buli at Niyog competition on 13 September at the Sports Complex.",
    dateLabel: "September 2026",
    sample: false,
    href: "https://www.sariaya.gov.ph/2026/09/23/cultural-fashion-show-sariaya-town-fiesta-2026/",
    sourceLabel: "sariaya.gov.ph",
  },
  {
    id: "up-ait-qr-2026",
    title: "QR codes planned for seven heritage houses",
    category: "announcement",
    summary:
      "UP Asian Institute of Tourism visited Sariaya on 29–30 April 2026 and said it would help install QR codes on seven heritage houses to support a Rizal Street walking tour and a Heritage Tourism Plan with Herencia Sariaya and the LGU.",
    dateLabel: "April–May 2026",
    sample: false,
    href: "https://ait.upd.edu.ph/2026/05/13/up-ait-conducts-rapid-tourism-assessment-and-stakeholder-consultation-in-sariaya-quezon/",
    sourceLabel: "UP Asian Institute of Tourism",
  },
  {
    id: "ambulances-2026",
    title: "15 barangay ambulances blessed",
    category: "health",
    summary:
      "On 21 December 2026 Mayor Marivic Gayeta led the blessing of 15 LGU-funded ambulances (about ₱27 million) for Castañas, Talaan Aplaya, Guisguis San Roque, Guisguis Talon, Bignay 1, Bignay 2, Manggalang Kiling, Sampaloc 1, Sampaloc Bogon, Mamala 1, Concepcion Pinagbakuran, Concepcion Banahaw, Gibanga, Pili, and Antipolo. Other barangays were told they would receive units the following year.",
    dateLabel: "21 December 2026",
    sample: false,
    href: "https://www.manilatimes.net/2026/12/23/regions/15-sariaya-lgus-get-new-ambulances/2496064",
    sourceLabel: "The Manila Times",
  },
  {
    id: "agri-tiangge-2026",
    title: "Agri-Trading Center tiangge opens",
    category: "livelihood",
    summary:
      "The municipal site reported the opening of the tiangge at Sariaya Agri-Trading Center in Sampaloc 2 on 17 July 2026. Produce, lambanog, and vinegar are sold Fridays and Sundays from 7:00 AM.",
    dateLabel: "17 July 2026",
    sample: false,
    href: "https://www.sariaya.gov.ph/2026/07/21/pagbubukas-ng-tiangge-sa-sariaya-agri-trading-center-facilities/",
    sourceLabel: "sariaya.gov.ph",
  },
  {
    id: "agawan-2026",
    title: "Agawan 2026 without the house-decoration contest",
    category: "announcement",
    summary:
      "Sariaya PIO, as reported by the Inquirer, said Agawan Festival 2026 would proceed while the house-decoration competition was cancelled during the energy emergency. Residents were still asked to keep simple harvest decorations.",
    dateLabel: "April–May 2026",
    sample: false,
    href: "https://newsinfo.inquirer.net/2218292/sariaya-quezon-trims-agawan-festival-activities-amid-energy-crisis",
    sourceLabel: "Inquirer / Sariaya PIO",
  },
  {
    id: "earthquake-drill-2026",
    title: "Second-quarter nationwide earthquake drill",
    category: "announcement",
    summary:
      "The LGU joined the 18 June 2026 NSED with MDRRMO, BFP, MPS, and the Coast Guard, including Duck-Cover-Hold, evacuation, rope rescue, and a fire-suppression demo.",
    dateLabel: "18 June 2026",
    sample: false,
    href: "https://www.sariaya.gov.ph/2026/06/18/%F0%9D%97%98%F0%9D%97%AE%F0%9D%97%BF%F0%9D%98%81%F0%9D%97%B5%F0%9D%97%BE%F0%9D%98%82%F0%9D%97%AE%F0%9D%97%B8%F0%9D%97%B2-%F0%9D%97%97%F0%9D%97%BF%F0%9D%97%B6%F0%9D%97%B9%F0%9D%97%B9/",
    sourceLabel: "sariaya.gov.ph",
  },
];

export const governmentNote =
  "Mayor Marivic T. Gayeta and Vice Mayor Arlene M. Genove follow the 2025 local election. Wikipedia’s current infobox lists the 2025 Sangguniang Bayan; confirm the sitting roster on sariaya.gov.ph.";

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
