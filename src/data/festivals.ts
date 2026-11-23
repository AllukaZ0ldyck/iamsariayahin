import type {
  CalendarEvent,
  Delicacy,
  FestivalTradition,
  Source,
} from "@/types/content";

const festivalSources: Source[] = [
  {
    label: "Wikipedia – Agawan Festival",
    url: "https://en.wikipedia.org/wiki/Agawan_Festival",
  },
  {
    label: "Municipality of Sariaya – Feast of San Isidro Labrador",
    url: "https://www.sariaya.gov.ph/2020/09/25/feast-of-san-isidro-labrador/",
  },
  {
    label: "URC – Agawan Festival 2024",
    url: "https://www.urcflour.com/stories/whatsnew/urc-supports-agawan-festival-2024-20240509-lfrm2",
  },
];

export const agawanOverview = {
  name: "Agawan Festival",
  dateLabel: "Every 15 May",
  month: 5,
  day: 15,
  alsoKnownAs: "Happy Pandemonium",
  patron: "San Isidro Labrador (Saint Isidore the Laborer)",
  summary:
    "Sariaya’s annual harvest thanksgiving. Houses are dressed with farm produce; after the procession, revelers scramble—“agaw”—for hanging goods. It is one of Quezon’s four May harvest festivals, alongside Lucban’s better-known Pahiyas.",
  etymology:
    "The name Agawan was coined by Rev. Fr. Raul Enriquez, former parish priest and Sariaya Tourism Council president, around the town’s 1999 Quadricentennial celebration.",
  houseDecor: [
    "Colorful buntal hats festooned on façades",
    "String beans (sitaw) draped as window curtains",
    "Banana leaves and trees adorning fences",
    "Bagakay poles hung with snacks, fruit, candies, kiping, and sometimes money",
  ],
  recentHighlights: [
    "Street dancing competitions",
    "Pinagong-eating contests (recent program piece highlighted in 2024 partnership coverage)",
    "Agawan sa Bagakay scramble",
  ],
  sources: festivalSources,
};

export const agawanTraditions: FestivalTradition[] = [
  {
    id: "bagakay",
    name: "Bagakay",
    summary:
      "Young bamboo branches or poles set up outside homes and along the route. From them hang the harvest bounty—kiping, fruit, candies, junk food, and occasionally cash—ready for the scramble.",
  },
  {
    id: "kiping",
    name: "Kiping",
    summary:
      "Colorful leaf-shaped wafers made from ground rice, hung as decoration and snatched as treat. Familiar across Quezon’s May harvest festivals, including Lucban’s Pahiyas.",
  },
  {
    id: "pabitin",
    name: "Pabitin",
    summary:
      "A hanging harvest rig—another form of suspended goodies prepared for the parade. Together with bagakay, it turns the procession path into a living feast.",
  },
  {
    id: "agawan-scramble",
    name: "The Agawan scramble",
    summary:
      "From the Tagalog agaw (to snatch). After—and during—the procession, people pull down bagakay treats while households also throw food, fruit, and money into the crowd. Young and old join; some bring sacks for their loot.",
  },
];

export const calendarEvents: CalendarEvent[] = [
  {
    id: "holy-week",
    name: "Holy Week & Pabasa",
    month: 3,
    recurring: true,
    summary:
      "Lenten observance culminating in Good Friday. In Sariaya, pabasa ng pasyon is often hosted in sponsor families’ houses, with meatless merienda such as pinagong, pancit, nilupak, tamales, and kakanin.",
    location: "Family homes and parish",
  },
  {
    id: "agawan",
    name: "Agawan Festival",
    month: 5,
    day: 15,
    recurring: true,
    summary:
      "Harvest thanksgiving for San Isidro Labrador—bagakay, kiping, pabitin, and the friendly scramble for heaven’s bounty.",
    location: "Poblacion streets and participating barangays",
  },
  {
    id: "santo-cristo",
    name: "Feast of the Exaltation of the Cross (Santo Cristo de Burgos)",
    month: 9,
    day: 14,
    recurring: true,
    summary:
      "Town fiesta honoring the miraculous Santo Cristo de Burgos image. Packed Masses, a perya (fiesta fair), farm goods at the market, and traditionally the local basketball championship on the eve.",
    location: "Poblacion & St. Francis of Assisi Parish",
  },
  {
    id: "belenismo",
    name: "Belenismo / Belen Festival",
    month: 12,
    recurring: true,
    summary:
      "December nativity-scene competition at Sariaya Plaza Park. Entries must use natural materials—especially coconut-tree products—showcasing the town’s copra identity in Christmas form.",
    location: "Sariaya Plaza Park",
  },
];

export const delicacies: Delicacy[] = [
  {
    id: "pinagong",
    name: "Pinagong",
    summary:
      "Turtle-shaped sweet bread (pagong = turtle), dense and slightly salty-sweet, traditionally associated with wood-fired baking and carabao’s or coconut milk. Locals dip it in black coffee as a creamer stand-in. A signature pasalubong of Sariaya.",
    whereToFind:
      "Sariaya Bread House (Maharlika Highway corner Rizal Street, beside the Natalio Enriquez House)—bakery since 1982, roughly 4 AM–5 PM. Also sold at neighborhood panaderias near the public market.",
    sources: [
      {
        label: "Wikivoyage – Sariaya",
        url: "https://en.wikivoyage.org/wiki/Sariaya",
      },
      {
        label: "UP foodways research (Guevarra) – Pinagong",
        url: "https://www.slideshare.net/slideshow/foodways-of-sariaya/4572832",
      },
    ],
  },
  {
    id: "tamales",
    name: "Sariaya Tamales",
    summary:
      "Mexican-influenced steamed packet of ground corn or rice with savory fillings such as chicken and salted egg, wrapped in banana leaf. A staple of fiesta and Holy Week merienda tables.",
    whereToFind:
      "Look for homemade stalls at Sariaya Public Market and during fiesta days; ask locals for the day’s trusted vendor.",
    sources: [
      {
        label: "Guevarra – Gastronomic performativities in Sariaya",
        url: "https://ebrary.net/146981/travel/gastronomic_performativities_festivals_sariaya_philippines",
      },
    ],
  },
  {
    id: "sinukmani",
    name: "Sinukmani (kakanin)",
    summary:
      "Glutinous rice cooked in coconut milk—comforting kakanin shared at gatherings, often with mango or other fruit on the side.",
    whereToFind:
      "Public market kakanin stalls and home kitchens during fiestas and Sunday visits.",
    sources: [
      {
        label: "Out of Town Blog – Things to do in Sariaya",
        url: "https://outoftownblog.com/best-things-to-do-in-sariaya-quezon/",
      },
    ],
  },
  {
    id: "nilupak",
    name: "Nilupak",
    summary:
      "Pounded banana or cassava with milk, peanuts, and butter—dense, sweet, and communal, often served at pabasa and family celebrations.",
    whereToFind: "Market snack stalls and family kitchens during Holy Week and fiestas.",
    sources: [
      {
        label: "Guevarra – Gastronomic performativities in Sariaya",
        url: "https://ebrary.net/146981/travel/gastronomic_performativities_festivals_sariaya_philippines",
      },
    ],
  },
  {
    id: "lambanog",
    name: "Lambanog",
    summary:
      "Local coco vodka distilled from fermented coconut sap. Central to festivities and the tagayan drinking round—verbal jousting that can negotiate friendship, politics, or courtship. Consume responsibly; this is an alcoholic drink.",
    whereToFind:
      "Local distillers and selected stores; ask residents for reputable sources. Not for minors.",
    note: "Adults only. Drink responsibly.",
    sources: [
      {
        label: "UP foodways research – Lambanog",
        url: "https://www.slideshare.net/slideshow/foodways-of-sariaya/4572832",
      },
    ],
  },
];

/** Next Agawan Festival date (15 May), rolling to next year after the feast day. */
export function nextAgawanDate(from: Date = new Date()): Date {
  const year =
    from.getMonth() > 4 || (from.getMonth() === 4 && from.getDate() > 15)
      ? from.getFullYear() + 1
      : from.getFullYear();
  return new Date(year, 4, 15, 0, 0, 0, 0);
}
