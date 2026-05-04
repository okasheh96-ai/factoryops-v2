import { Link } from 'react-router-dom'
import { getMachineProfileExtras } from '../data/machineProfiles'
import { machines } from '../data/mockData'

export function Machines() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <p className="text-sm text-muted">Criticality A assets drive customer OTIF — watch health and PM drift.</p>
        <h2 className="mt-1 text-xl font-semibold tracking-tight text-ink">Fleet overview</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {machines.map((m) => {
          const pmRisk = m.hoursSinceLastPm > 2000
          const healthRisk = m.healthScore < 70
          const hasProfile = Boolean(getMachineProfileExtras(m.id))
          return (
            <article
              key={m.id}
              className="rounded-xl border border-border bg-surface p-5 shadow-[var(--shadow-card)] transition hover:border-slate-300 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted">{m.assetTag}</p>
                  <h3 className="mt-1 truncate text-base font-semibold text-ink">
                    <Link
                      to={`/machines/${m.id}`}
                      className="text-primary hover:underline"
                    >
                      {m.name}
                    </Link>
                  </h3>
                  <p className="mt-0.5 text-sm text-muted">{m.line}</p>
                  {hasProfile && (
                    <p className="mt-2 text-xs font-medium text-emerald-700">Full profile · history & linked parts</p>
                  )}
                </div>
                <span className="shrink-0 rounded-md border border-border bg-canvas px-2 py-0.5 text-xs font-medium text-muted">
                  Class {m.criticality}
                </span>
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div>
                  <dt className="text-xs text-muted">Manufacturer</dt>
                  <dd className="font-medium text-ink">
                    {m.manufacturer} {m.model}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">Hours since PM</dt>
                  <dd className={`font-medium tabular-nums ${pmRisk ? 'text-danger' : 'text-ink'}`}>
                    {m.hoursSinceLastPm.toLocaleString()} h
                  </dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-xs text-muted">Health score</dt>
                  <dd className="mt-1 flex items-center gap-3">
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-canvas">
                      <div
                        className={`h-full rounded-full ${healthRisk ? 'bg-danger' : 'bg-success'}`}
                        style={{ width: `${m.healthScore}%` }}
                      />
                    </div>
                    <span className={`text-sm font-semibold tabular-nums ${healthRisk ? 'text-danger' : 'text-success'}`}>
                      {m.healthScore}
                    </span>
                  </dd>
                </div>
              </dl>
            </article>
          )
        })}
      </div>
    </div>
  )
}
