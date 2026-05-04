import { Link, useParams } from 'react-router-dom'
import {
  getInventoryBySku,
  getMachineById,
  getTechniciansByIds,
  inventory,
  workOrders,
} from '../data/mockData'
import { evaluateReadiness } from '../lib/readiness'
import { PriorityBadge, ReadinessBadge, WorkOrderStatusBadge } from '../components/StatusBadge'

export function WorkOrderDetail() {
  const { id } = useParams()
  const wo = workOrders.find((w) => w.id === id)
  const machine = wo ? getMachineById(wo.machineId) : undefined
  const crew = wo ? getTechniciansByIds(wo.assignedTechIds) : []
  const readiness = wo ? evaluateReadiness(wo, inventory) : { ready: true, shortfalls: [] }

  if (!wo) {
    return (
      <div className="mx-auto max-w-2xl rounded-xl border border-border bg-surface p-8 text-center shadow-[var(--shadow-card)]">
        <p className="text-sm text-muted">Work order not found.</p>
        <Link to="/work-orders" className="mt-4 inline-block text-sm font-medium text-primary hover:underline">
          Back to queue
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link to="/work-orders" className="text-sm font-medium text-muted hover:text-ink">
        ← Work orders
      </Link>

      <div className="rounded-xl border border-border bg-surface p-6 shadow-[var(--shadow-card)]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-mono text-sm text-muted">
              #{wo.queueNumber} · {wo.id}
            </p>
            <h2 className="mt-1 text-xl font-semibold tracking-tight text-ink">{wo.title}</h2>
            <p className="mt-2 text-sm text-muted">
              {machine?.name} · {machine?.line}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <PriorityBadge value={wo.priority} />
            <WorkOrderStatusBadge value={wo.status} />
            <ReadinessBadge ready={readiness.ready} />
          </div>
        </div>

        <dl className="mt-6 grid gap-4 border-t border-border pt-6 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-muted">Procedure</dt>
            <dd className="mt-1 font-mono text-sm text-ink">{wo.procedureRef}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-muted">Estimated labor</dt>
            <dd className="mt-1 text-sm text-ink">{wo.estimatedHours} h</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs font-medium uppercase tracking-wide text-muted">Assigned technicians</dt>
            <dd className="mt-2 flex flex-wrap gap-2">
              {crew.map((t) => (
                <span
                  key={t.id}
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-canvas px-3 py-1.5 text-sm"
                >
                  <span className="font-medium text-ink">{t.name}</span>
                  <span className="text-xs text-muted">{t.trade}</span>
                </span>
              ))}
            </dd>
          </div>
        </dl>
      </div>

      <div
        className={`rounded-xl border p-6 shadow-[var(--shadow-card)] ${
          readiness.ready
            ? 'border-emerald-200 bg-success-soft'
            : 'border-red-200 bg-danger-soft'
        }`}
      >
        <h3 className="text-sm font-semibold text-ink">BOM vs storeroom (live)</h3>
        <p className="mt-1 text-sm text-muted">
          {readiness.ready
            ? 'All quantities are available on hand. This work order can move to execution without procurement risk.'
            : 'Starting now would burn labor hours waiting on material. Hold the line until the shortages below are cleared.'}
        </p>
        <ul className="mt-4 divide-y divide-border/60 rounded-lg border border-border bg-surface">
          {wo.requiredParts.map((req) => {
            const row = getInventoryBySku(req.sku)
            const ok = (row?.qtyOnHand ?? 0) >= req.qty
            return (
              <li key={req.sku} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm">
                <div className="min-w-0">
                  <p className="font-mono text-xs text-muted">{req.sku}</p>
                  <p className="truncate text-ink">{row?.name ?? 'Unknown SKU'}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium tabular-nums text-ink">
                    Need {req.qty} · On hand {row?.qtyOnHand ?? 0}
                  </p>
                  <p className={`text-xs font-medium ${ok ? 'text-success' : 'text-danger'}`}>
                    {ok ? 'Covers requirement' : `Short by ${req.qty - (row?.qtyOnHand ?? 0)}`}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
