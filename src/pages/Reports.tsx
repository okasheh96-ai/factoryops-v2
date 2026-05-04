import { technicianPerformanceRows } from '../data/technicianPerformanceReport'

export function Reports() {
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-ink">Reports</h1>
        <p className="mt-1 text-sm text-muted">One snapshot — enough for a weekly review.</p>
      </div>

      <section className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
        <div className="border-b border-border bg-canvas px-5 py-4">
          <h2 className="text-sm font-semibold text-ink">Technician performance</h2>
          <p className="mt-0.5 text-xs text-muted">Last 30 days (demo).</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[400px] text-left text-sm">
            <thead className="border-b border-border text-xs font-semibold uppercase tracking-wide text-muted">
              <tr>
                <th className="px-5 py-3">Name</th>
                <th className="px-5 py-3 text-right">Jobs done</th>
                <th className="px-5 py-3 text-right">Avg completion time</th>
                <th className="px-5 py-3 text-right">Delays</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {technicianPerformanceRows.map((row) => (
                <tr key={row.name} className="hover:bg-canvas/60">
                  <td className="px-5 py-3 font-medium text-ink">{row.name}</td>
                  <td className="px-5 py-3 text-right tabular-nums text-muted">{row.jobsCompleted}</td>
                  <td className="px-5 py-3 text-right tabular-nums text-muted">{row.avgTimeHours} h</td>
                  <td
                    className={`px-5 py-3 text-right font-medium tabular-nums ${
                      row.delays > 0 ? 'text-amber-700' : 'text-emerald-700'
                    }`}
                  >
                    {row.delays}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="border-t border-border px-5 py-4">
          <button
            type="button"
            className="inline-flex h-10 items-center justify-center rounded-lg border border-border bg-canvas px-4 text-sm font-semibold text-ink transition hover:bg-slate-100"
          >
            Export to Excel
          </button>
          <p className="mt-2 text-xs text-muted">Visual only in this prototype.</p>
        </div>
      </section>
    </div>
  )
}
