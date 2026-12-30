import type { Source } from "@/types/content";
import catalogJson from "@/data/legislationCatalog.json";

export type MeasureKind =
  | "ordinance"
  | "kautusan"
  | "code"
  | "appropriation"
  | "resolution"
  | "executive-order"
  | "provincial-review"
  | "other";

export type LegislativeMeasure = {
  id: string;
  slug: string;
  kind: MeasureKind;
  number: string | null;
  year: number | null;
  title: string;
  shortTitle: string;
  category: string | null;
  elisType: string | null;
  elisNo: string | null;
  documentNumber: string | null;
  status: string;
  topics: string[];
  barangaySlugs: string[];
  attachments: string[];
  sources: Source[];
  origin: string;
  summary: string;
  issued?: string;
  filed?: string;
  sessionDate?: string;
  sponsor?: string;
  amountPhp?: number;
};

export const legislationCatalog = catalogJson as LegislativeMeasure[];

export const kindLabels: Record<MeasureKind, string> = {
  ordinance: "Municipal ordinance",
  kautusan: "Kautusang pambayan",
  code: "Code / tax ordinance",
  appropriation: "Appropriation / budget",
  resolution: "Resolution",
  "executive-order": "Executive order",
  "provincial-review": "Provincial review",
  other: "Other record",
};

export const topicLabels: Record<string, string> = {
  budget: "Budget & revenue",
  "land-use": "Land use",
  traffic: "Traffic & transport",
  agriculture: "Agriculture",
  health: "Health",
  "social-welfare": "Social welfare",
  environment: "Environment",
  "public-safety": "Public safety",
  governance: "Governance",
  market: "Market & franchises",
  "heritage-tourism": "Heritage & tourism",
  education: "Education & youth",
  disaster: "Disaster",
};

export const legislationSources: Source[] = [
  {
    label: "sariaya.gov.ph – Municipal Ordinances",
    url: "https://www.sariaya.gov.ph/2020/11/15/municipal-ordinances/",
  },
  {
    label: "sariaya.gov.ph – Resolutions",
    url: "https://www.sariaya.gov.ph/2021/02/06/resolutions/",
  },
  {
    label: "sariaya.gov.ph – Sangguniang Bayan",
    url: "https://www.sariaya.gov.ph/sangguniang-bayan/",
  },
  {
    label: "Quezon ELIS online archive",
    url: "https://sp.quezon.gov.ph/legislative/elis",
  },
  {
    label: "NARO – Tanggapan ng Sangguniang Bayan, Sariaya",
    url: "https://naro.law.upd.edu.ph/search?agency=tanggapan-ng-sangguniang-bayan--sariaya%2C-quezon",
  },
  {
    label: "Office of the Secretary to the Sanggunian – citizen charter PDF",
    url: "https://www.sariaya.gov.ph/wp-content/uploads/2025/03/OFFICE-OF-THE-SECRETARY-TO-THE-SANGGUNIAN.pdf",
  },
];

export const sanggunianOffice = {
  name: "Sangguniang Bayan ng Sariaya",
  secretary: "Mercedita L. de Luna",
  address: "Mabini Street, Barangay Poblacion 6, Sariaya, Quezon 4322",
  phone: "(042) 525-8663",
  tel: "+63425258663",
  trunk: "(042) 525-8450",
  facebook: "https://www.facebook.com/SangguniangBayanNgSariaya",
  note: "The municipal website timed out during research on 27 December 2026. Catalog entries come from ELIS, NARO, published PDFs, session reports, and news. Confirm the signed text with the SB secretariat.",
};

export const sbMembers = [
  {
    id: "genove-vm",
    name: "Arlene M. Genove",
    role: "Vice Mayor / Presiding Officer",
    committees: ["Presides over regular sessions"],
  },
  {
    id: "cambel",
    name: "Joel N. Cambel",
    role: "SB Member",
    committees: [
      "Gender, Women and Family Welfare",
      "Human Rights",
      "Social Welfare",
      "Agriculture and Livelihood",
      "Trade, Commerce and Industry",
      "Ways and Means",
    ],
  },
  {
    id: "alcala",
    name: "Vince Rudolph E. Alcala",
    role: "SB Member",
    committees: ["Human Rights (Vice-Chair)", "Transportation (sponsor of the 2023 truck ban)"],
  },
  {
    id: "marucap",
    name: "Renz Kevin E. Marucap",
    role: "SB Member",
    committees: [
      "Cooperatives and Livelihood",
      "Health",
      "Games and Amusements",
      "Tourism",
      "Tricycle Franchising Regulatory Board",
    ],
  },
  {
    id: "genove-a",
    name: "Arvin M. Genove",
    role: "SB Member",
    committees: ["Labor and Employment"],
  },
  {
    id: "remo",
    name: "Minerva R. Remo",
    role: "SB Member",
    committees: [
      "Gender, Women and Family Welfare (Vice-Chair)",
      "Games and Amusements (Vice-Chair)",
    ],
  },
  {
    id: "delapena",
    name: "Teodorico C. De La Peña",
    role: "SB Member",
    committees: [
      "Finance, Budget and Appropriation",
      "Rules and Privileges",
      "Ordinances and Legal Matters",
    ],
  },
  {
    id: "decena",
    name: "Ryan C. Decena",
    role: "SB Member",
    committees: [
      "Education, Culture and Information Technology",
      "Good Government, Public Ethics and Accountability",
      "Transportation and Communication",
      "Public Information Oversight",
    ],
  },
  {
    id: "obnasca",
    name: "Jayson M. Obnasca",
    role: "SB Member",
    committees: [
      "Peace and Order and Public Safety",
      "Public Utilities and Facilities",
      "Public Works",
      "Housing and Land Utilization",
    ],
  },
  {
    id: "gayeta-lnb",
    name: "Romulo P. Gayeta",
    role: "Liga ng mga Barangay President / ex-officio",
    committees: [
      "Environment Protection and Natural Resources",
      "Market and Slaughterhouse",
      "Barangay Affairs",
      "Disaster Risk Reduction and Management",
      "Youth Welfare Development",
      "Sports Development",
    ],
  },
  {
    id: "lopez-sk",
    name: "Aicon Candace T. Lopez",
    role: "PPSK / ex-officio (named in a 27 October 2026 SB greeting)",
    committees: ["Youth / SK federation"],
  },
];

export const legislativeProcess = [
  {
    id: "file",
    title: "Filing",
    body: "A councilor, the mayor, or a committee files a proposed ordinance or resolution with the SB secretariat.",
  },
  {
    id: "first",
    title: "First reading",
    body: "The measure is read by title and referred to the committee that owns the subject.",
  },
  {
    id: "committee",
    title: "Committee work",
    body: "The committee studies the draft, may call a hearing, and reports back to the floor.",
  },
  {
    id: "second",
    title: "Second reading",
    body: "The full text is debated. Amendments happen here. Some urgent measures skip the usual gap before third reading.",
  },
  {
    id: "third",
    title: "Third reading",
    body: "Members vote on the final text. Ordinances usually need a majority of all SB members.",
  },
  {
    id: "mayor",
    title: "Mayor’s action",
    body: "The mayor may sign or veto. The SB can override a veto by the vote required in the Local Government Code.",
  },
  {
    id: "review",
    title: "Provincial review",
    body: "Sariaya ordinances and some resolutions go to the Sangguniang Panlalawigan through Quezon ELIS. Review can approve, return, or declare a budget inoperative.",
  },
  {
    id: "publish",
    title: "Posting and effectivity",
    body: "Approved measures are posted. Tax and penal ordinances follow publication rules. Certified copies come from the SB secretary.",
  },
];

export const certifiedCopySteps = [
  {
    step: 1,
    actor: "Requester",
    action: "Submit a request letter and sign the logbook.",
    time: "3 minutes",
    staff: "Lorna D. Marcuap, Bookbinder",
  },
  {
    step: 2,
    actor: "SB secretariat",
    action: "Verify the record in the database or archive and prepare the copy.",
    time: "10 minutes",
    staff: "Tristan Ferdinand Zoleta, Stenographer Reporter II",
  },
  {
    step: 3,
    actor: "SB Secretary",
    action: "Sign and dry-seal the certified copy.",
    time: "1 minute",
    staff: "Mercedita L. de Luna, SB Secretary",
  },
  {
    step: 4,
    actor: "Requester",
    action: "Receive the document. The citizen charter lists the service as free for this transaction path.",
    time: "5–7 minutes",
    staff: "Lorna D. Marcuap, Bookbinder",
  },
];

export const truckBan = {
  ordinance: "2023-01",
  road: "General Luna Street / Maharlika Highway / National Highway (poblacion)",
  alternate: "Quezon Eco-Tourism Road",
  days: "Monday to Saturday",
  banHours: [
    { start: "06:00", end: "09:00", label: "6:00–9:00 AM" },
    { start: "11:00", end: "13:00", label: "11:00 AM–1:00 PM" },
    { start: "15:00", end: "19:00", label: "3:00–7:00 PM" },
  ],
  windowHours: [
    { start: "09:00", end: "11:00", label: "9:00–11:00 AM" },
    { start: "13:00", end: "15:00", label: "1:00–3:00 PM" },
  ],
  fine: "₱2,500, or subsidiary imprisonment of not more than one month if the fine is unpaid, as printed in the published excerpt.",
  exemptions: [
    "Armed Forces of the Philippines",
    "Fire, police, and other units answering a fire call",
    "Municipal, provincial, and national government trucks",
    "MERALCO emergency crew",
    "Telephone company repair crew",
  ],
};

export type SessionRecord = {
  id: string;
  date: string;
  label: string;
  kind: "regular" | "committee" | "online" | "activity";
  summary: string;
  measureSlugs: string[];
  sources: Source[];
};

export const sessionRecords: SessionRecord[] = [
  {
    id: "2023-03-06",
    date: "2023-03-06",
    label: "Regular session, 6 March 2023",
    kind: "regular",
    summary:
      "Published excerpts show the SB session hall took up Municipal Ordinance No. 2023-01 (truck ban) and Municipal Ordinance No. 2023-02 (Cotta Realty reclassification).",
    measureSlugs: ["mo-2023-01", "mo-2023-02"],
    sources: [
      {
        label: "Truck Ban PDF excerpts",
        url: "https://www.sariaya.gov.ph/wp-content/uploads/2020/11/MO-01-2023-Truck-Ban.pdf",
      },
    ],
  },
  {
    id: "2024-12-18",
    date: "2024-12-18",
    label: "Committee meeting, 18 December 2024",
    kind: "committee",
    summary:
      "News reports say the council voted to amend the 2018 zoning ordinance and end quarry zones. The later numbered measure is Municipal Ordinance No. 2025-02.",
    measureSlugs: ["mo-2025-02"],
    sources: [
      {
        label: "Sentinel Times, 21 December 2024",
        url: "https://www.sentineltimes.net/2024/12/sariaya-council-votes-to-end-quarrying.html",
      },
    ],
  },
  {
    id: "2025-10-27",
    date: "2025-10-27",
    label: "Regular session, 27 October 2025",
    kind: "regular",
    summary:
      "News reports say the SB approved Municipal Ordinance No. 2025-02, converting the quarry sub-zone to tourism and public utility use.",
    measureSlugs: ["mo-2025-02"],
    sources: [
      {
        label: "Sentinel Times, 16 January 2026",
        url: "https://www.sentineltimes.net/2026/01/from-quarry-to-tourism-permanent-land.html",
      },
    ],
  },
  {
    id: "2026-02-03",
    date: "2026-02-03",
    label: "Session reported 3 February 2026",
    kind: "regular",
    summary:
      "News reports say the SB passed a resolution supporting agrarian reform beneficiaries affected by the Gala landholdings CLOA cancellation. The resolution number was not in the public account.",
    measureSlugs: ["res-farmers-gala-2026"],
    sources: [
      {
        label: "Quezon Chronos, 27 February 2026",
        url: "https://quezonchronos.com/2026/02/27/therma-luzon-inc-nakiisa-sa-bayanihan-sa-kalikasan-2026-sa-pagbilao-2/",
      },
    ],
  },
  {
    id: "2026-09-22",
    date: "2026-09-22",
    label: "Code formulation workshop, 22–24 September 2026",
    kind: "activity",
    summary:
      "The SB joined formulation work on a Municipal Environmental Code, Sanitation Code, and Tourism Code in Tagaytay. Drafts are not posted as enacted ordinances on this site.",
    measureSlugs: [],
    sources: [
      {
        label: "Sangguniang Bayan ng Sariaya public posts",
        url: "https://www.globgov.com/PH/Sariaya/116209134689442/Sangguniang-Bayan-ng-Sariaya",
      },
    ],
  },
  {
    id: "2026-10-06",
    date: "2026-10-06",
    label: "58th Regular Session, 6 October 2026",
    kind: "regular",
    summary:
      "Reported measures: Resolution 556-2026, barangay supplemental budgets 558–562, and Municipal Ordinance No. 2026-11 on the ₱170/kg live-weight hog reference price. The session also heard water-system and COMELEC updates.",
    measureSlugs: [
      "res-556-2026",
      "res-558-2026",
      "res-559-2026",
      "res-560-2026",
      "res-561-2026",
      "res-562-2026",
      "mo-2026-11-11103",
    ],
    sources: [
      {
        label: "Vice Mayor Arlene Genove public post, 8 October 2026",
        url: "https://www.govserv.org/PH/Sariaya/530691597464038/Vice-Mayor-Arlene-Genove",
      },
    ],
  },
  {
    id: "2026-10-13",
    date: "2026-10-13",
    label: "Regular session, 13 October 2026",
    kind: "regular",
    summary:
      "The SB Facebook page posted a regular session for this date. The municipal ordinances page attaches a file labeled SB-Oct-13_1 beside Ordinance No. 2026-15.",
    measureSlugs: [],
    sources: [
      {
        label: "Sangguniang Bayan ng Sariaya public posts",
        url: "https://www.govern1.com/PH/Sariaya/116209134689442/Sangguniang-Bayan-ng-Sariaya",
      },
    ],
  },
  {
    id: "2026-10-20",
    date: "2026-10-20",
    label: "Regular session, 20 October 2026",
    kind: "regular",
    summary: "The SB posted a live regular session for 20 October 2026. A public agenda was not captured here.",
    measureSlugs: [],
    sources: [
      {
        label: "Sangguniang Bayan ng Sariaya public posts",
        url: "https://www.govern1.com/PH/Sariaya/116209134689442/Sangguniang-Bayan-ng-Sariaya",
      },
    ],
  },
  {
    id: "2026-10-22",
    date: "2026-10-22",
    label: "Committee meeting, 22 October 2026",
    kind: "committee",
    summary: "The SB posted a committee meeting for this date.",
    measureSlugs: [],
    sources: [
      {
        label: "Sangguniang Bayan ng Sariaya public posts",
        url: "https://www.govern1.com/PH/Sariaya/116209134689442/Sangguniang-Bayan-ng-Sariaya",
      },
    ],
  },
  {
    id: "2026-10-26",
    date: "2026-10-26",
    label: "Regular session via online, 26 October 2026",
    kind: "online",
    summary: "The SB posted an online regular session for 26 October 2026.",
    measureSlugs: [],
    sources: [
      {
        label: "Sangguniang Bayan ng Sariaya public posts",
        url: "https://www.govern1.com/PH/Sariaya/116209134689442/Sangguniang-Bayan-ng-Sariaya",
      },
    ],
  },
  {
    id: "2026-11-03",
    date: "2026-11-03",
    label: "Regular session, 3 November 2026",
    kind: "regular",
    summary: "The SB and Sariaya PIO posted a live regular session for 3 November 2026.",
    measureSlugs: [],
    sources: [
      {
        label: "Sangguniang Bayan ng Sariaya public posts",
        url: "https://www.govern1.com/PH/Sariaya/116209134689442/Sangguniang-Bayan-ng-Sariaya",
      },
    ],
  },
  {
    id: "2026-11-05",
    date: "2026-11-05",
    label: "62nd Regular Session, reported 5 November 2026",
    kind: "regular",
    summary:
      "The Vice Mayor reported that the 62nd regular session discussed barangay budgets, town projects, and farmer support, then referred measures to committees.",
    measureSlugs: [],
    sources: [
      {
        label: "Vice Mayor Arlene Genove public posts",
        url: "https://www.govserv.org/PH/Sariaya/530691597464038/Vice-Mayor-Arlene-Genove",
      },
    ],
  },
  {
    id: "2026-11-09",
    date: "2026-11-09",
    label: "Benchmarking in Santa Cruz, Laguna, 9 November 2026",
    kind: "activity",
    summary:
      "The SB studied Santa Cruz systems for a paperless sanggunian, e-legislative tracking, and records management. This is a study visit, not a Sariaya session.",
    measureSlugs: [],
    sources: [
      {
        label: "Sangguniang Bayan ng Sariaya public posts",
        url: "https://www.govern1.com/PH/Sariaya/116209134689442/Sangguniang-Bayan-ng-Sariaya",
      },
    ],
  },
  {
    id: "2026-11-12",
    date: "2026-11-12",
    label: "64th Regular Session, reported 12 November 2026",
    kind: "regular",
    summary:
      "The Vice Mayor reported that barangay annual budgets, supplemental budgets, and fund-augmentation requests were referred to the Committee on Budget and Appropriations. The same week included a CLUP–zoning draft review for 2027–2039.",
    measureSlugs: [],
    sources: [
      {
        label: "Vice Mayor Arlene Genove public posts",
        url: "https://www.govserv.org/PH/Sariaya/530691597464038/Vice-Mayor-Arlene-Genove",
      },
    ],
  },
];

export function getMeasure(slug: string) {
  return legislationCatalog.find((item) => item.slug === slug);
}

export function allMeasureSlugs() {
  return legislationCatalog.map((item) => item.slug);
}

export function measuresForBarangay(slug: string) {
  return legislationCatalog.filter((item) => item.barangaySlugs.includes(slug));
}

export function relatedMeasures(measure: LegislativeMeasure, limit = 6) {
  return legislationCatalog
    .filter((item) => item.slug !== measure.slug)
    .map((item) => {
      const sharedTopics = item.topics.filter((topic) =>
        measure.topics.includes(topic),
      ).length;
      const sameKind = item.kind === measure.kind ? 1 : 0;
      const sameYear = item.year && item.year === measure.year ? 1 : 0;
      return { item, score: sharedTopics * 3 + sameKind + sameYear };
    })
    .filter((row) => row.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((row) => row.item);
}

export function catalogStats() {
  const years = [
    ...new Set(
      legislationCatalog
        .map((item) => item.year)
        .filter((year): year is number => Boolean(year)),
    ),
  ].sort((a, b) => b - a);
  return {
    total: legislationCatalog.length,
    ordinances: legislationCatalog.filter((item) =>
      ["ordinance", "kautusan", "code"].includes(item.kind),
    ).length,
    resolutions: legislationCatalog.filter((item) => item.kind === "resolution")
      .length,
    appropriations: legislationCatalog.filter(
      (item) => item.kind === "appropriation",
    ).length,
    executiveOrders: legislationCatalog.filter(
      (item) => item.kind === "executive-order",
    ).length,
    withPdf: legislationCatalog.filter((item) => item.attachments.length > 0)
      .length,
    sessions: sessionRecords.length,
    years,
  };
}
