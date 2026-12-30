export function ContentGap({
  title = "What is not yet documented here",
  items,
}: {
  title?: string;
  items: string[];
}) {
  if (items.length === 0) return null;
  return (
    <aside className="mt-8 rounded-2xl border border-dashed border-hairline bg-parchment-deep/50 px-4 py-4">
      <h2 className="text-sm font-semibold tracking-wide text-muted uppercase">
        {title}
      </h2>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-coconut">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </aside>
  );
}
