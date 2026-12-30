import { getBarangay } from "@/data/barangays";
import { topicLabels, type LegislativeMeasure } from "@/data/legislation";

export function residentBrief(measure: LegislativeMeasure) {
  const topics = measure.topics
    .map((topic) => topicLabels[topic] ?? topic)
    .join(", ");
  const names = measure.barangaySlugs
    .map((slug) => getBarangay(slug)?.name ?? slug)
    .join(", ");
  const who = names
    ? `Named barangays: ${names}.`
    : "Town-wide unless the PDF names a smaller area.";
  const pdf = measure.attachments.length
    ? "Open the attached PDF for the official wording before acting on it."
    : "No PDF is attached here. Ask the Sangguniang Bayan desk for a certified copy if you need the official text.";

  return {
    headline: measure.summary,
    who,
    topics: topics || "Governance",
    action: pdf,
    note: "This is a finding aid, not a certified copy.",
  };
}
