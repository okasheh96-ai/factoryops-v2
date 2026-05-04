import { Link } from 'react-router-dom'
import { getMachineById, getTechniciansByIds, inventory, workOrders } from '../data/mockData'
import type { WorkOrder } from '../data/types'
import { evaluateReadiness } from '../lib/readiness'

type LifecycleStatus = 'open' | 'in_progress' | 'completed'

function lifecycleStatus(wo: WorkOrder): LifecycleStatus {
  if (wo.status === 'completed') return 'completed'
  if (wo.status === 'in_progress') return 'in_progress'
  return 'open'
}

function machineDisplay(wo: WorkOrder) {
  return wo.machineLabel ?? getMachineById(wo.machineId)?.name ?? '—'
}

function technicianFirstNames(wo: WorkOrder) {
  return getTechniciansByIds(wo.assignedTechIds)
    .map((t) => t.name.split(' ')[0])
    .join(', ')
}

export function WorkOrders() {
  const rows = [...workOrders].sort((a, b) => a.queueNumber - b.queueNumber)

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-ink">Work orders</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            FactoryOps compares each BOM to storeroom balances <span className="font-medium text-ink">before</span>{' '}
            technicians are sent to the line. <span className="font-medium text-danger">Missing parts</span> and{' '}
            <span className="font-medium text-danger">delay risk</span> surface here first — not after the clock
            starts.
          </p>
        </div>
        <Link
          to="/work-orders/new"
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 self-start rounded-lg bg-primary px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          <span className="text-base leading-none" aria-hidden>
            ➕
          </span>
          Create Work Order
        </Link>
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-[var(--shadow-card)]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[880px] text-left text-sm">
            <thead className="border-b border-border bg-canvas text-xs font-semibold uppercase tracking-wide text-muted">
              <tr>
                <th className="px-4 py-3">Work order ID</th>
                <th className="px-4 py-3">Machine</th>
                <th className="px-4 py-3">Technician</th>
                <th className="px-4 py-3">Status</th>
                <th className="border-x-2 border-red-200 bg-red-50/90 px-4 py-3 text-red-950 shadow-inner">
                  Parts status
                </th>
                <th className="px-4 py-3">Delay risk</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map((wo) => {
                const life = lifecycleStatus(wo)
                const parts = evaluateReadiness(wo, inventory)
                const partsMissing = !parts.ready
                const showDelayRisk = life !== 'completed' && partsMissing

                return (
                  <tr key={wo.id} className="hover:bg-canvas/70">
                    <td className="px-4 py-3">
                      <Link
                        to={`/work-orders/${wo.id}`}
                        className="font-mono text-sm font-bold tabular-nums text-primary hover:underline"
                      >
                        #{wo.queueNumber}
                      </Link>
                      <p className="mt-0.5 max-w-[220px] truncate text-xs text-muted">{wo.title}</p>
                    </td>
                    <td className="px-4 py-3 font-medium text-ink">{machineDisplay(wo)}</td>
                    <td className="px-4 py-3 text-ink">{technicianFirstNames(wo) || '—'}</td>
                    <td className="px-4 py-3">
                      <LifecycleStatusPill status={life} />
                    </td>
                    <td
                      className={`border-x-2 px-4 py-3 ${
                        partsMissing
                          ? 'border-red-300 bg-red-50/80'
                          : 'border-emerald-200 bg-emerald-50/50'
                      }`}
                    >
                      <PartsStatusPill ready={parts.ready} />
                    </td>
                    <td className="px-4 py-3">
                      {life === 'completed' ? (
                        <span className="text-xs font-medium text-muted">—</span>
                      ) : showDelayRisk ? (
                        <span className="inline-flex items-center rounded-md border border-red-300 bg-red-100 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-red-800">
                          At risk
                        </span>
                      ) : (
                        <span className="text-xs font-medium text-emerald-700">On track</span>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function LifecycleStatusPill({ status }: { status: LifecycleStatus }) {
  if (status === 'completed') {
    return (
      <span className="inline-flex rounded-md bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-200/80">
        Completed
      </span>
    )
  }
  if (status === 'in_progress') {
    return (
      <span className="inline-flex rounded-md bg-blue-100 px-2.5 py-1 text-xs font-semibold text-blue-800 ring-1 ring-blue-200/80">
        In progress
      </span>
    )
  }
  return (
    <span className="inline-flex rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200/90">
      Open
    </span>
  )
}

function PartsStatusPill({ ready }: { ready: boolean }) {
  if (ready) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-600 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-white shadow-sm">
        <span className="size-1.5 rounded-full bg-white/90" aria-hidden />
        Ready
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md bg-red-600 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-white shadow-sm">
      <span className="size-1.5 rounded-full bg-white/90" aria-hidden />
      Missing parts
    </span>
  )
}
