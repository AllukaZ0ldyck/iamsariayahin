import { fareMatrixNote, fareRows } from "@/data/directory";

export function FareMatrix() {
  return (
    <div className="space-y-4">
      <p className="rounded-xl border border-dashed border-terracotta/40 bg-parchment-deep/50 px-4 py-3 text-sm text-coconut">
        {fareMatrixNote}
      </p>
      <div className="overflow-x-auto rounded-2xl border border-coconut/10 bg-card shadow-sm">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-banahaw text-parchment">
            <tr>
              <th className="px-4 py-3 font-medium">Route</th>
              <th className="px-4 py-3 font-medium">Mode</th>
              <th className="px-4 py-3 font-medium">Fare</th>
              <th className="px-4 py-3 font-medium">Notes</th>
            </tr>
          </thead>
          <tbody>
            {fareRows.map((row) => (
              <tr
                key={row.id}
                className="border-t border-coconut/10 odd:bg-parchment/40"
              >
                <td className="px-4 py-3 font-medium text-ink">{row.route}</td>
                <td className="px-4 py-3 text-coconut">{row.mode}</td>
                <td className="px-4 py-3 font-semibold text-terracotta">
                  {row.fare}
                </td>
                <td className="px-4 py-3 text-muted">{row.notes ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
