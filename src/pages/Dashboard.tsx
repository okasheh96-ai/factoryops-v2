import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { dashboardAlerts } from '../data/dashboardAlerts'
import { dashboardKpis } from '../data/dashboardKpis'
import { workflowPipelineStages } from '../data/dashboardPipeline'
import { technicianFloorStatus } from '../data/dashboardTechnicians'
import type { FloorTechState } from '../data/dashboardTechnicians'
import { inventory, workOrders } from '../data/mockData'
import { evaluateReadiness } from '../lib/readiness'

export function Dashboard() {
  const { activeWorkOrders, overdueJobs, machinesAtRisk, estimatedDelayLossDisplay } = dashboardKpis
  const [selectedStage, setSelectedStage] = useState<string | null>(null)

  const partsBlockedCount = useMemo(
    () =>
      workOrders.filter((w) => w.status !== 'completed' && !evaluateReadiness(w, inventory).ready).length,
    [],
  )
  const partsCheckAtRisk = partsBlockedCount > 0

  return (
    <div className="mx-auto max-w-5xl space-y-10 pb-10">
      <header className="flex flex-col gap-4 border-b border-border pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">Control tower</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink">Dashboard</h1>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">
            Parts checked <span className="font-medium text-ink">before</span> work starts — delays surface here first.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            to="/work-orders/new"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            New work order
          </Link>
          <Link
            to="/work-orders"
            className="inline-flex h-10 items-center justify-center rounded-lg border border-border bg-surface px-4 text-sm font-medium text-ink transition hover:bg-canvas"
          >
            Queue
          </Link>
        </div>
      </header>

      <section aria-label="Key metrics" className="grid gap-3 sm:grid-cols-3">
        <KpiCard label="Active work orders" value={activeWorkOrders} variant="neutral" />
        <KpiCard label="Overdue jobs" value={overdueJobs} variant="danger" />
        <KpiCard label="Machines at risk" value={machinesAtRisk} variant="warning" />
      </section>

      <section aria-label="Workflow pipeline">
        <h2 className="text-[11px] font-semibold uppercase tracking-wider text-muted">Workflow</h2>
        <p className="mt-1 text-sm text-muted">Tap a stage (demo).</p>
        <div className="mt-4 flex flex-wrap items-stretch gap-2 md:flex-nowrap">
          {workflowPipelineStages.map((stage, i) => {
            const isParts = stage.key === 'parts'
            const blockedHighlight = isParts && partsCheckAtRisk
            const isSelected = selectedStage === stage.key
            return (
              <div key={stage.key} className="flex min-w-[100px] flex-1 items-center gap-1">
                <button
                  type="button"
                  onClick={() => setSelectedStage(stage.key)}
                  className={[
                    'flex min-w-0 flex-1 flex-col rounded-xl border px-2 py-3 text-center shadow-sm transition',
                    blockedHighlight
                      ? 'border-red-300 bg-red-50 ring-2 ring-red-200/80'
                      : 'border-border bg-surface hover:border-slate-300',
                    isSelected ? 'ring-2 ring-primary ring-offset-2 ring-offset-canvas' : '',
                  ].join(' ')}
                >
                  <p className="text-xl font-semibold tabular-nums text-ink">{stage.count}</p>
                  <p className="mt-1 text-[10px] font-medium leading-tight text-muted">{stage.label}</p>
                  {blockedHighlight && (
                    <p className="mt-1.5 text-[10px] font-semibold leading-tight text-red-700">⚠ Parts missing</p>
                  )}
                </button>
                {i < workflowPipelineStages.length - 1 && (
                  <span className="hidden shrink-0 text-muted md:inline" aria-hidden>
                    →
                  </span>
                )}
              </div>
            )
          })}
        </div>
        {selectedStage && (
          <p className="mt-3 text-xs text-muted">
            Selected: <span className="font-medium text-ink">{workflowPipelineStages.find((s) => s.key === selectedStage)?.label}</span>
          </p>
        )}
      </section>

      <section
        className="rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 sm:px-5"
        aria-label="Financial signal"
      >
        <p className="text-sm font-medium text-amber-950">
          Estimated loss from delays: <span className="font-semibold tabular-nums">{estimatedDelayLossDisplay}</span>
        </p>
      </section>

      <section aria-label="Alerts">
        <div className="flex items-center justify-between">
          <h2 className="text-[11px] font-semibold uppercase tracking-wider text-muted">Alerts</h2>
          <span className="rounded-full bg-red-600 px-2 py-0.5 text-[11px] font-semibold text-white">
            {dashboardAlerts.length}
          </span>
        </div>
        <div className="mt-3 space-y-2">
          {dashboardAlerts.map((alert) => (
            <Link
              key={alert.id}
              to={`/work-orders/new?alert=${encodeURIComponent(alert.id)}`}
              className="flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50/90 px-4 py-3 transition hover:bg-red-50"
            >
              <p className="text-sm font-medium text-red-950">{alert.headline}</p>
              <span className="shrink-0 text-xs font-semibold text-primary">Fix now →</span>
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="Technicians">
        <h2 className="text-[11px] font-semibold uppercase tracking-wider text-muted">Technicians</h2>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {technicianFloorStatus.map((row) => (
            <li
              key={row.name}
              className="flex items-center justify-between rounded-xl border border-border bg-surface px-4 py-3"
            >
              <span className="text-sm font-medium text-ink">{row.name}</span>
              <TechStatePill state={row.state} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

function KpiCard({
  label,
  value,
  variant,
}: {
  label: string
  value: number
  variant: 'neutral' | 'danger' | 'warning'
}) {
  const box =
    variant === 'danger'
      ? 'border-red-200 bg-red-50'
      : variant === 'warning'
        ? 'border-amber-200 bg-amber-50'
        : 'border-border bg-surface'
  const num =
    variant === 'danger' ? 'text-red-700' : variant === 'warning' ? 'text-amber-900' : 'text-ink'

  return (
    <div className={`rounded-xl border p-4 shadow-sm ${box}`}>
      <p className="text-xs text-muted">{label}</p>
      <p className={`mt-1 text-3xl font-semibold tabular-nums ${num}`}>{value}</p>
    </div>
  )
}

function TechStatePill({ state }: { state: FloorTechState }) {
  const styles: Record<FloorTechState, string> = {
    idle: 'bg-blue-100 text-blue-800 ring-1 ring-blue-200/80',
    in_progress: 'bg-emerald-100 text-emerald-900 ring-1 ring-emerald-200/80',
    paused: 'bg-amber-100 text-amber-950 ring-1 ring-amber-200/80',
    warning: 'bg-red-100 text-red-800 ring-1 ring-red-200/80',
  }
  const labels: Record<FloorTechState, string> = {
    idle: 'Idle',
    in_progress: 'In progress',
    paused: 'Paused',
    warning: 'Warning',
  }
  return (
    <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${styles[state]}`}>{labels[state]}</span>
  )
}
