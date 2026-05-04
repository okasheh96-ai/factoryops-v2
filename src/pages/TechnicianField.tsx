import { useCallback, useEffect, useRef, useState } from 'react'

type JobStatus = 'idle' | 'paused' | 'in_progress' | 'warning'

const INITIAL_CHECKLIST = [
  { id: '1', label: 'Inspect filter', done: false },
  { id: '2', label: 'Replace bearing', done: false },
  { id: '3', label: 'Test machine', done: false },
] as const

export function TechnicianField() {
  const [status, setStatus] = useState<JobStatus>('idle')
  const [checklist, setChecklist] = useState(() =>
    INITIAL_CHECKLIST.map((row) => ({ ...row, done: false as boolean })),
  )
  const [completedFlash, setCompletedFlash] = useState(false)
  const delayTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const clearDelayTimer = useCallback(() => {
    if (delayTimerRef.current) {
      clearTimeout(delayTimerRef.current)
      delayTimerRef.current = null
    }
  }, [])

  useEffect(() => {
    if (status !== 'in_progress') {
      clearDelayTimer()
      return
    }
    delayTimerRef.current = setTimeout(() => {
      setStatus('warning')
      delayTimerRef.current = null
    }, 20_000)
    return clearDelayTimer
  }, [status, clearDelayTimer])

  function toggleItem(id: string) {
    setChecklist((rows) => rows.map((r) => (r.id === id ? { ...r, done: !r.done } : r)))
  }

  function handleStart() {
    if (status === 'idle' || status === 'paused') setStatus('in_progress')
  }

  function handlePause() {
    clearDelayTimer()
    if (status === 'in_progress' || status === 'warning') setStatus('paused')
  }

  function handleComplete() {
    clearDelayTimer()
    setStatus('idle')
    setChecklist(INITIAL_CHECKLIST.map((row) => ({ ...row, done: false })))
    setCompletedFlash(true)
    window.setTimeout(() => setCompletedFlash(false), 2200)
  }

  function handleReportDelay() {
    clearDelayTimer()
    setStatus('warning')
  }

  const allChecked = checklist.every((r) => r.done)
  const live = status === 'in_progress' || status === 'warning'

  return (
    <div className="mx-auto flex max-w-md flex-col px-3 py-4 sm:px-0">
      <p className="mb-3 text-center text-[11px] text-muted">Technician · field</p>

      <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-md">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">Status</p>
            <p className="mt-0.5 text-sm font-semibold text-ink">
              {status === 'idle' && 'Idle'}
              {status === 'paused' && 'Paused'}
              {status === 'in_progress' && 'In progress'}
              {status === 'warning' && 'Warning'}
            </p>
          </div>
          <StatusDot status={status} />
        </div>

        <div className="border-b border-emerald-200 bg-emerald-50 px-4 py-2.5">
          <p className="text-center text-xs font-semibold text-emerald-900">All required parts verified ✓</p>
        </div>

        <div className="border-b border-border px-4 py-4">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">Assigned job</p>
          <p className="mt-1 text-lg font-semibold text-ink">CNC Press #3</p>
          <p className="text-xs text-muted">WO #1024</p>
        </div>

        {status === 'warning' && (
          <div className="border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs font-semibold text-amber-950">
            Delay detected · escalate or check parts
          </div>
        )}

        {completedFlash && (
          <div className="border-b border-emerald-200 bg-emerald-50 px-4 py-2 text-center text-xs font-semibold text-emerald-900">
            Job completed.
          </div>
        )}

        <div className="px-4 py-4">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">Checklist</p>
          <ul className="mt-2 space-y-2">
            {checklist.map((item) => (
              <li key={item.id}>
                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-border bg-canvas px-3 py-3">
                  <input
                    type="checkbox"
                    checked={item.done}
                    onChange={() => toggleItem(item.id)}
                    className="size-6 rounded border-slate-300 text-primary"
                  />
                  <span className={`text-sm font-medium ${item.done ? 'text-muted line-through' : 'text-ink'}`}>
                    {item.label}
                  </span>
                </label>
              </li>
            ))}
          </ul>
          {live && !allChecked && (
            <p className="mt-2 text-center text-[11px] text-amber-800">Finish checklist before complete.</p>
          )}
        </div>

        <div className="space-y-2 border-t border-border bg-canvas p-4">
          <button
            type="button"
            onClick={handleStart}
            disabled={status === 'in_progress' || status === 'warning'}
            className="flex h-14 w-full items-center justify-center rounded-xl bg-emerald-600 text-base font-semibold text-white transition enabled:hover:bg-emerald-500 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
          >
            Start
          </button>
          <button
            type="button"
            onClick={handlePause}
            disabled={!live}
            className="flex h-14 w-full items-center justify-center rounded-xl border-2 border-border bg-surface text-base font-semibold text-ink transition enabled:hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Pause
          </button>
          <button
            type="button"
            onClick={handleComplete}
            disabled={status === 'idle' || status === 'paused' || !allChecked}
            className="flex h-14 w-full items-center justify-center rounded-xl bg-primary text-base font-semibold text-white transition enabled:hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
          >
            Complete
          </button>
          {status === 'in_progress' && (
            <button
              type="button"
              onClick={handleReportDelay}
              className="w-full py-2 text-xs font-semibold text-amber-800 underline"
            >
              Simulate delay
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

function StatusDot({ status }: { status: JobStatus }) {
  const map = {
    idle: 'bg-blue-500',
    paused: 'bg-amber-400',
    in_progress: 'bg-emerald-500',
    warning: 'bg-red-500',
  } as const
  return <span className={`size-3 rounded-full ${map[status]}`} title={status} />
}
