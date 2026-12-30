import type { QuizQuestion } from "@/types/content";

export const quizQuestions: QuizQuestion[] = [
  {
    id: "founded",
    prompt: "In what year do town histories date Sariaya’s founding?",
    choices: ["1571", "1599", "1748", "1902"],
    answer: 1,
    explain:
      "Franciscan mission work at the coastal settlement is dated 17 April 1599.",
    trail: "heritage",
  },
  {
    id: "church",
    prompt: "The present Saint Francis of Assisi church fabric was completed in…",
    choices: ["1599", "1641", "1748", "1922"],
    answer: 2,
    explain:
      "The barn-style Baroque church was completed in 1748 after earlier sites were abandoned.",
    trail: "heritage",
  },
  {
    id: "agawan",
    prompt: "Agawan Festival is held every…",
    choices: ["15 March", "15 May", "14 September", "15 December"],
    answer: 1,
    explain:
      "The San Isidro Labrador harvest feast and scramble fall on 15 May.",
    trail: "agawan",
  },
  {
    id: "kiping",
    prompt: "Kiping, hung on bagakay during Agawan, is…",
    choices: [
      "A coconut-leaf nativity figure",
      "A leaf-shaped rice wafer",
      "A type of lambanog jar",
      "A buntal fishing net",
    ],
    answer: 1,
    explain:
      "Kiping are colorful leaf-shaped wafers made from ground rice.",
    trail: "agawan",
  },
  {
    id: "banahaw",
    prompt: "Sariaya is unusual among Banahaw towns because it also has…",
    choices: [
      "A railway museum",
      "A sea coast on Tayabas Bay",
      "A Spanish fort on the summit",
      "A UNESCO listing already granted",
    ],
    answer: 1,
    explain:
      "Wikipedia describes Sariaya as the only Banahaw town in Quezon and Laguna with a sea coast.",
    trail: "barangay",
  },
  {
    id: "pinagong",
    prompt: "Pinagong is named for its shape, which recalls a…",
    choices: ["Turtle", "Coconut", "Bamboo pole", "Church bell"],
    answer: 0,
    explain: "Pagong means turtle; pinagong is the turtle-shaped Sariaya bread.",
    trail: "agawan",
  },
  {
    id: "barangays",
    prompt: "How many barangays does Sariaya have?",
    choices: ["33", "39", "43", "48"],
    answer: 2,
    explain: "The municipality is subdivided into 43 barangays.",
    trail: "barangay",
  },
  {
    id: "fiesta",
    prompt: "The town fiesta on 14 September honors…",
    choices: [
      "San Isidro Labrador",
      "Santo Cristo de Burgos",
      "Our Lady of Mount Carmel",
      "St. Joseph only",
    ],
    answer: 1,
    explain:
      "14 September is the Feast of the Exaltation of the Cross and the Santo Cristo de Burgos.",
    trail: "heritage",
  },
  {
    id: "valse",
    prompt: "Valse de Sariaya, launched in 2026, is…",
    choices: [
      "A new beach resort strip",
      "The town’s first locally developed folk dance",
      "A UNESCO listing certificate",
      "A jeepney route to Lucena",
    ],
    answer: 1,
    explain:
      "Sentinel Times reported the March 2026 launch of Valse de Sariaya as the municipality’s first locally developed folk dance rooted in local history.",
    trail: "civic",
  },
  {
    id: "municipio",
    prompt: "The 1931 Art Deco municipal hall was designed by…",
    choices: ["Juan Nakpil", "Juan Arellano", "Andres Luna de San Pedro", "Felix Roxas"],
    answer: 1,
    explain:
      "Juan Arellano designed the Asingan-type Art Deco municipio completed in 1931.",
    trail: "heritage",
  },
];
