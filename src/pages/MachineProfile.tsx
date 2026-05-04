import { Link, useParams } from 'react-router-dom'
import { getMachineProfileExtras, criticalityToLabel } from '../data/machineProfiles'
import { machines } from '../data/mockData'

export function MachineProfile() {
  const { id } = useParams()
  const machine = machines.find((m) => m.id === id)
  const extras = machine ? getMachineProfileExtras(machine.id) : undefined

  if (!machine) {
    return (
      <div className="mx-auto max-w-md rounded-xl border border-border bg-surface p-8 text-center">
        <p className="text-sm text-muted">Machine not found.</p>
        <Link to="/machines" className="mt-3 inline-block text-sm font-medium text-primary hover:underline">
          ← Machines
        </Link>
      </div>
    )
  }

  const criticalityLabel = extras?.criticalityDisplay ?? criticalityToLabel(machine.criticality)

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Link to="/machines" className="text-sm text-muted hover:text-ink">
            ← Machines
          </Link>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-ink">{machine.name}</h1>
          <p className="mt-1 text-sm text-muted">Asset value in one view.</p>
        </div>
        <Link
          to={machine.id === 'cnc-press-3' ? '/work-orders/new?alert=cnc-hydraulic' : '/work-orders/new'}
          className="inline-flex h-10 shrink-0 items-center justify-center rounded-lg bg-primary px-4 text-sm font-semibold text-white hover:bg-blue-700"
        >
          New work order
        </Link>
      </div>

      <section className="rounded-2xl border border-border bg-surface p-6">
        <h2 className="text-[11px] font-semibold uppercase tracking-wider text-muted">Machine</h2>
        <dl className="mt-4 grid gap-4 sm:grid-cols-3">
          <div>
            <dt className="text-xs text-muted">Model</dt>
            <dd className="mt-1 font-semibold text-ink">{machine.model}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted">Location</dt>
            <dd className="mt-1 font-semibold text-ink">{machine.line}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted">Criticality</dt>
            <dd className="mt-1">
              <span className="rounded-md bg-slate-100 px-2 py-1 text-xs font-semibold">{criticalityLabel}</span>
            </dd>
          </div>
        </dl>
        <p className="mt-4 font-mono text-[11px] text-muted">{machine.assetTag}</p>
      </section>

      <section className="rounded-2xl border border-border bg-surface p-6">
        <h2 className="text-[11px] font-semibold uppercase tracking-wider text-muted">Maintenance summary</h2>
        {extras ? (
          <dl className="mt-4 space-y-3 text-sm">
            <div>
              <dt className="text-xs text-muted">Last repair</dt>
              <dd className="font-medium text-ink">{extras.lastRepairRelative}</dd>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2">
              <dt className="text-[11px] font-semibold text-amber-900">Frequent issue</dt>
              <dd className="mt-1 font-medium text-amber-950">{extras.frequentIssue}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Upcoming maintenance</dt>
              <dd className="font-medium text-emerald-800">{extras.upcomingMaintenanceRelative}</dd>
            </div>
          </dl>
        ) : (
          <p className="mt-4 text-sm text-muted">No extended summary.</p>
        )}
      </section>

      {extras?.totalCostYtd && (
        <section className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="text-[11px] font-semibold uppercase tracking-wider text-muted">Total maintenance cost</h2>
          <p className="mt-3 text-3xl font-semibold tabular-nums text-ink">{extras.totalCostYtd}</p>
          <p className="mt-1 text-sm text-muted">{extras.totalCostNote ?? 'Simple YTD estimate.'}</p>
        </section>
      )}

      {extras && extras.linkedParts.length > 0 && (
        <section className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="text-[11px] font-semibold uppercase tracking-wider text-muted">Linked parts</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {extras.linkedParts.map((part) => (
              <li key={part} className="rounded-lg border border-border bg-canvas px-3 py-1.5 text-sm">
                {part}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
