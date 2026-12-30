export function SectionIndex({
  index,
  label,
}: {
  index: string;
  label: string;
}) {
  return (
    <p className="section-index">
      {index} <span className="text-ink/25">/</span> {label}
    </p>
  );
}
