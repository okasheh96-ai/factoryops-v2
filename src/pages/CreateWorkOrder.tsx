import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { getDashboardAlert } from '../data/dashboardAlerts'
import {
  BOM_BY_MACHINE,
  type WoCreateMachineId,
  type WoCreatePriority,
  type WoCreateTechId,
  WO_CREATE_MACHINES,
  WO_CREATE_TECHNICIANS,
  bomHasShortfall,
  defaultMachineForAlert,
} from '../data/createWorkOrderIntelligence'

export function CreateWorkOrder() {
  const [searchParams] = useSearchParams()
  const alertId = searchParams.get('alert')

  return <CreateWorkOrderForm key={alertId ?? '__none__'} alertId={alertId} />
}

function CreateWorkOrderForm({ alertId }: { alertId: string | null }) {
  const navigate = useNavigate()
  const fromAlert = getDashboardAlert(alertId)

  const [machineId, setMachineId] = useState<WoCreateMachineId>(() => defaultMachineForAlert(alertId))
  const [priority, setPriority] = useState<WoCreatePriority>('medium')
  const [techId, setTechId] = useState<WoCreateTechId>('ahmed')
  const [acceptedPartsRisk, setAcceptedPartsRisk] = useState(false)

  const lines = BOM_BY_MACHINE[machineId]
  const hasShortfall = bomHasShortfall(lines)
  const blockedSubmit = hasShortfall && !acceptedPartsRisk

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (blockedSubmit) return
    navigate('/work-orders', { replace: false, state: { createdDraft: true } })
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8 pb-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link to="/" className="text-sm text-muted hover:text-ink">
          ← Dashboard
        </Link>
        <Link to="/work-orders" className="text-sm font-medium text-primary hover:underline">
          Queue
        </Link>
      </div>

      <div>
        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">Core decision</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink md:text-3xl">New work order</h1>
        <p className="mt-2 max-w-xl text-sm text-muted">Spare parts gate runs before the job is committed.</p>
      </div>

      {fromAlert && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm text-amber-950">
          <span className="font-medium">Alert:</span> {fromAlert.headline}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="space-y-5 rounded-2xl border border-border bg-surface p-6 lg:col-span-4">
            <h2 className="text-[11px] font-semibold uppercase tracking-wider text-muted">Work order</h2>

            <div>
              <label htmlFor="wo-machine" className="text-xs text-muted">
                Machine
              </label>
              <select
                id="wo-machine"
                value={machineId}
                onChange={(e) => {
                  setMachineId(e.target.value as WoCreateMachineId)
                  setAcceptedPartsRisk(false)
                }}
                className="mt-1.5 w-full rounded-lg border border-border bg-canvas px-3 py-2.5 text-sm text-ink outline-none transition focus:border-primary focus:ring-1 focus:ring-primary"
              >
                {WO_CREATE_MACHINES.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="wo-tech" className="text-xs text-muted">
                Technician
              </label>
              <select
                id="wo-tech"
                value={techId}
                onChange={(e) => setTechId(e.target.value as WoCreateTechId)}
                className="mt-1.5 w-full rounded-lg border border-border bg-canvas px-3 py-2.5 text-sm text-ink outline-none transition focus:border-primary focus:ring-1 focus:ring-primary"
              >
                {WO_CREATE_TECHNICIANS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="wo-priority" className="text-xs text-muted">
                Priority
              </label>
              <select
                id="wo-priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value as WoCreatePriority)}
                className="mt-1.5 w-full rounded-lg border border-border bg-canvas px-3 py-2.5 text-sm text-ink outline-none transition focus:border-primary focus:ring-1 focus:ring-primary"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div className="flex flex-col gap-2 border-t border-border pt-5">
              <button
                type="submit"
                disabled={blockedSubmit}
                className="h-11 rounded-lg bg-primary text-sm font-semibold text-white transition enabled:hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
              >
                Create work order
              </button>
              {hasShortfall && !acceptedPartsRisk && (
                <button
                  type="button"
                  onClick={() => setAcceptedPartsRisk(true)}
                  className="h-11 rounded-lg border-2 border-red-200 bg-white text-sm font-semibold text-red-800 transition hover:bg-red-50"
                >
                  Proceed anyway (risk)
                </button>
              )}
              <Link
                to="/work-orders"
                className="flex h-10 items-center justify-center rounded-lg border border-border text-sm font-medium text-ink hover:bg-canvas"
              >
                Cancel
              </Link>
            </div>
          </div>

          <div
            className={`transition-[box-shadow,transform] duration-300 ease-out lg:col-span-8 ${
              hasShortfall && !acceptedPartsRisk ? 'lg:translate-y-0' : ''
            }`}
          >
            <div
              className={`overflow-hidden rounded-2xl border bg-surface shadow-lg transition-colors duration-300 ${
                hasShortfall && !acceptedPartsRisk
                  ? 'border-red-200 ring-1 ring-red-100'
                  : 'border-border ring-0'
              }`}
            >
              <div className="border-b border-border bg-canvas px-5 py-4">
                <h2 className="text-lg font-semibold text-ink">Parts intelligence</h2>
                <p className="mt-0.5 text-sm text-muted">Required parts vs storeroom.</p>
              </div>

              <div className="space-y-4 p-5">
                {!hasShortfall && (
                  <div
                    className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900 transition-opacity duration-300"
                    role="status"
                  >
                    ✓ All parts available — safe to schedule
                  </div>
                )}

                {hasShortfall && (
                  <div
                    className={`rounded-xl border border-red-300 bg-red-50 px-4 py-3 ${!acceptedPartsRisk ? 'fo-pulse-red' : ''}`}
                    role="alert"
                  >
                    <p className="text-sm font-semibold text-red-900">
                      ⚠ This job will be delayed — required parts not available
                    </p>
                    <p className="mt-2 text-xs font-medium text-red-800/90">
                      Estimated delay: 2–3 days · Production at risk
                    </p>
                    {acceptedPartsRisk && (
                      <p className="mt-2 text-xs font-medium text-amber-900">Risk acknowledged — you may submit.</p>
                    )}
                  </div>
                )}

                <ul className="space-y-2">
                  {lines.map((line) => {
                    const ok = line.qtyOnHand >= line.qtyRequired
                    return (
                      <li
                        key={line.key}
                        className={`flex flex-col gap-1 rounded-xl border px-4 py-3 transition-all duration-300 sm:flex-row sm:items-center sm:justify-between ${
                          ok
                            ? 'border-emerald-200 bg-emerald-50/60'
                            : `border-red-300 bg-red-50 ${!acceptedPartsRisk ? 'ring-2 ring-red-200/70' : ''}`
                        }`}
                      >
                        <div>
                          <p className={`text-sm font-semibold ${ok ? 'text-ink' : 'text-red-900'}`}>{line.name}</p>
                          <p className="mt-0.5 text-xs text-muted">
                            Need {line.qtyRequired} · On hand {line.qtyOnHand}
                          </p>
                          {!ok && (
                            <p className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-red-700">
                              Will block job start
                            </p>
                          )}
                        </div>
                        <span
                          className={`shrink-0 self-start rounded-full px-2.5 py-1 text-xs font-semibold sm:self-center ${
                            ok ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'
                          }`}
                        >
                          {ok ? 'Available' : 'Missing'}
                        </span>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}
