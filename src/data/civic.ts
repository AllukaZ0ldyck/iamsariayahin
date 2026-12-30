import type { Source } from "@/types/content";

export const civicSources: Source[] = [
  {
    label: "Wikipedia – Sariaya",
    url: "https://en.wikipedia.org/wiki/Sariaya",
  },
  {
    label: "Municipality of Sariaya – Office of the Mayor",
    url: "https://www.sariaya.gov.ph/office-of-the-mayor/",
  },
  {
    label: "Municipality of Sariaya – Office of the Vice Mayor",
    url: "https://www.sariaya.gov.ph/office-of-the-vice-mayor/",
  },
  {
    label: "Rappler – Sariaya 2025 election results",
    url: "https://ph.rappler.com/elections/2025/local-race/quezon/sariaya",
  },
  {
    label: "Wikipedia – 2025 Quezon local elections",
    url: "https://en.wikipedia.org/wiki/2025_Quezon_local_elections",
  },
];

export const electedOfficials = {
  mayor: {
    name: "Marivic Tronila Gayeta",
    shortName: "Marivic T. Gayeta",
    party: "Lakas–CMD",
    votes2025: 53057,
    email: "gilas.sariaya.quezon@gmail.com",
    phone: "(042) 525-8450",
  },
  viceMayor: {
    name: "Arlene Maniebo Genove",
    shortName: "Arlene M. Genove",
    party: "STAN Q",
    votes2025: 51472,
    email: "vicemayor.arlene.genove@gmail.com",
    phone: "(042) 525-8450",
  },
  representative: {
    name: "David “Jay-jay” Suarez",
    district: "Quezon 2nd District",
    note: "Re-elected unopposed in 2025; Wikipedia lists him as Deputy Speaker.",
  },
  governor: {
    name: "Angelina “Doktora Helen” Tan",
    note: "Quezon governor, re-elected in 2025.",
  },
  councilors: [
    { name: "Joel N. Cambel", ballotName: "Joel Cambel", votes2025: 44818 },
    { name: "Vince Rudolph E. Alcala", ballotName: "Vince Alcala", votes2025: 43614 },
    { name: "Renz Kevin E. Marucap", ballotName: "Renz Marcuap", votes2025: 43009 },
    { name: "Arvin M. Genove", ballotName: "Kuya Arvin Genove", votes2025: 42208 },
    { name: "Minerva R. Remo", ballotName: "Minerva Remo", votes2025: 41121 },
    { name: "Teodorico C. De La Peña", ballotName: "Teody De la Peña", votes2025: 41031 },
    { name: "Ryan C. Decena", ballotName: "Ryan Decena", votes2025: 37573 },
    { name: "Jayson M. Obnasca", ballotName: "Kulot Obnasca", votes2025: 35842 },
  ],
  sources: civicSources,
};

export const socialAccounts = [
  {
    id: "pio",
    label: "Sariaya PIO",
    network: "Facebook",
    href: "https://www.facebook.com/SariayaPIO",
    note: "Municipal Public Information Office updates, including festival advisories.",
  },
  {
    id: "tourism-fb",
    label: "Visit Sariaya",
    network: "Facebook",
    href: "https://www.facebook.com/VisitSariaya",
    note: "Tourism-facing page linked from municipal and directory listings.",
  },
  {
    id: "tourism-ig",
    label: "@visitsariaya",
    network: "Instagram",
    href: "https://www.instagram.com/visitsariaya/",
    note: "Listed on GovDirectory as the municipal Instagram account.",
  },
  {
    id: "bfp",
    label: "BFP R4A Sariaya Fire Station",
    network: "Facebook",
    href: "https://www.facebook.com/246922088512303",
    note: "Station page that publishes fire-emergency numbers.",
  },
];

export const tourismOffice = {
  name: "Sariaya Tourism, Culture and the Arts Office",
  phone: "(042) 322-4620",
  tel: "+63423224620",
  email: "lgutourismsariaya@gmail.com",
  address: "Mabini Street, Poblacion 6, Sariaya, Quezon 4322",
  hours: "Monday–Friday, 8:00 AM–5:00 PM",
  sources: [
    {
      label: "Wikivoyage – Sariaya (updated Nov 2026)",
      url: "https://en.wikivoyage.org/wiki/Sariaya",
    },
  ] as Source[],
};

export const townFacts = {
  density2024: "810.79 / km²",
  elevationTownM: 139,
  highestElevationM: 2167,
  households2024: 45059,
  assets2024: "₱1.639 billion",
  expenditure2024: "₱333.5 million",
  liabilities2024: "₱637.2 million",
  climateType: "PAGASA Type III — seasons not very pronounced; relatively dry December–April",
  sisterCity: "Santa Clarita, California, United States (since 2003)",
  dialect: "Tagalog",
  areaCode: "+63 (0)42",
  psgc: "0405645000",
  uniqueCoast:
    "Wikipedia describes Sariaya as the only Mount Banahaw town in Quezon and Laguna with a sea coast.",
  unescoNote:
    "Wikipedia and Wikivoyage report that the LGU and NCCA have been designated to work toward UNESCO World Heritage listing for the heritage town. No listing is claimed here.",
  businessAward2026:
    "On 9 November 2026 Sariaya received the Quezon Business Excellence Award for Highest Business Retention Rate (Category A) and was a distinguished finalist for Most New Registered Businesses.",
};

export const censusSeries = [
  { year: 1903, population: 12453 },
  { year: 1918, population: 14158 },
  { year: 1939, population: 25736 },
  { year: 1948, population: 29904 },
  { year: 1960, population: 42089 },
  { year: 1970, population: 58997 },
  { year: 1975, population: 66847 },
  { year: 1980, population: 74148 },
  { year: 1990, population: 91081 },
  { year: 1995, population: 100709 },
  { year: 2000, population: 114568 },
  { year: 2007, population: 128248 },
  { year: 2010, population: 138894 },
  { year: 2015, population: 148980 },
  { year: 2020, population: 161868 },
  { year: 2024, population: 172018 },
];

export const rainfallMm = [
  { month: "Jan", mm: 92 },
  { month: "Feb", mm: 55 },
  { month: "Mar", mm: 46 },
  { month: "Apr", mm: 62 },
  { month: "May", mm: 117 },
  { month: "Jun", mm: 184 },
  { month: "Jul", mm: 211 },
  { month: "Aug", mm: 211 },
  { month: "Sep", mm: 233 },
  { month: "Oct", mm: 320 },
  { month: "Nov", mm: 323 },
  { month: "Dec", mm: 263 },
];

export const climateNote =
  "Monthly rainfall and temperature figures on Wikipedia are attributed to World Weather Online, not a PAGASA station table. Treat them as a climate sketch.";

export const hospitals = [
  {
    id: "greg",
    name: "Greg Hospital",
    address: "General Luna Street, Barangay Poblacion 1",
    kind: "Private hospital",
  },
  {
    id: "soler",
    name: "Soler General Hospital",
    address: "Mabini Street, Barangay Poblacion 6",
    kind: "Private hospital",
  },
  {
    id: "ace",
    name: "ACE Medical Center – Sariaya",
    address: "Maharlika Highway, Barangay Gibanga",
    kind: "Private hospital",
    phone: "+63 917 133 5033",
  },
];

export const schools = {
  districts: ["Sariaya East Schools District", "Sariaya West Schools District"],
  higher: [
    "CSTC – College of Sciences, Technology, and Communications, Inc.",
    "Colegio de Santo Cristo de Burgos",
  ],
  secondary: [
    "Sariaya Institute",
    "St. Joseph’s Academy of Sariaya, Quezon",
    "St. Francis High School",
    "Mamala Integrated School",
    "Lutucan Integrated National High School",
    "Governor Anacleto C. Alcala National High School",
    "Canda National High School",
    "Sariaya National High School",
    "Pili National High School",
    "Janagdong National High School",
  ],
};

export const notablePeople = [
  {
    name: "Leo Austria",
    note: "Former professional basketball player and head coach of the San Miguel Beermen.",
  },
  {
    name: "Lily Monteverde",
    note: "Movie producer.",
  },
  {
    name: "Emiliano A. Gala",
    note: "Member of the Philippine Assembly from 1907 to 1909.",
  },
];

export const tourismZones = [
  {
    id: "kapatagan",
    name: "Kapatagan",
    meaning: "Plains",
    body: "Farming country of coconut, rice, and mixed crops. Bagsakan trade in Tumbaga and the agri-trading tiangge in Sampaloc 2 sit in this livelihood belt.",
  },
  {
    id: "karagatan",
    name: "Karagatan",
    meaning: "Sea",
    body: "Tayabas Bay barangays—Castañas, Guisguis, Bignay, Talaan Aplaya, Manggalang Kiling—with black volcanic sand and the Eco-Tourism Road resort strip.",
  },
  {
    id: "kabundukan",
    name: "Kabundukan",
    meaning: "Mountain",
    body: "Banahaw foothills in Concepcion Banahaw, Sampaloc Bogon, and neighboring upland barangays. The mountain is a sacred landscape; follow protected-area rules.",
  },
];

export const transportNotes = [
  {
    title: "Maharlika through town",
    body: "Maharlika Highway (N1) becomes congested General Luna Street through the poblacion.",
  },
  {
    title: "Eco-Tourism Road",
    body: "Quezon Eco-Tourism Road (N422) serves the coastal resort barangays.",
  },
  {
    title: "Provincial buses",
    body: "DLTB, JAC, JAM, and LLI buses run Manila–Lucena and stop in town; Supreme serves Batangas–Lucena via Candelaria.",
  },
  {
    title: "Published fares",
    body: "Wikivoyage (May 2026) lists about ₱14 from Lucena terminal and ₱43.75–₱117.25 from Batangas—confirm current fares.",
  },
  {
    title: "Jeepney towns",
    body: "Jeepneys connect Sariaya with Tiaong, Dolores, Candelaria, Tayabas, and Lucena.",
  },
  {
    title: "Tricycle terminals",
    body: "Tricycle terminals sit near the public market and at Quezon Avenue / Magdami Street.",
  },
  {
    title: "Road projects",
    body: "SLEX Toll Road 4 is planned with one exit west of the town proper; a Sariaya Bypass Road is being built to decongest Maharlika.",
  },
  {
    title: "Old PNR alignment",
    body: "The old PNR line between San Pablo and Lucena runs through the municipality.",
  },
];

export const ambulanceBarangays2026 = [
  "Castañas",
  "Talaan Aplaya",
  "Guisguis San Roque",
  "Guisguis Talon",
  "Bignay 1",
  "Bignay 2",
  "Manggalang Kiling",
  "Sampaloc 1",
  "Sampaloc Bogon",
  "Mamala 1",
  "Concepcion Pinagbakuran",
  "Concepcion Banahaw",
  "Gibanga",
  "Pili",
  "Antipolo",
];
