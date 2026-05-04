import type { Priority, WorkOrderStatus } from '../data/types'

const priorityStyles: Record<Priority, string> = {
  critical: 'bg-danger-soft text-danger ring-1 ring-red-200',
  high: 'bg-amber-50 text-amber-800 ring-1 ring-amber-200/80',
  standard: 'bg-slate-100 text-slate-700 ring-1 ring-slate-200',
  low: 'bg-slate-50 text-slate-600 ring-1 ring-slate-200/80',
}

const statusStyles: Record<WorkOrderStatus, string> = {
  draft: 'bg-slate-100 text-slate-600',
  scheduled: 'bg-primary-soft text-primary',
  parts_blocked: 'bg-danger-soft text-danger',
  ready: 'bg-success-soft text-success',
  in_progress: 'bg-indigo-50 text-indigo-700',
  completed: 'bg-slate-100 text-slate-500 line-through decoration-slate-400',
}

const statusLabel: Record<WorkOrderStatus, string> = {
  draft: 'Draft',
  scheduled: 'Scheduled',
  parts_blocked: 'Parts blocked',
  ready: 'Ready to start',
  in_progress: 'In progress',
  completed: 'Completed',
}

export function PriorityBadge({ value }: { value: Priority }) {
  return (
    <span
      className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium capitalize ${priorityStyles[value]}`}
    >
      {value}
    </span>
  )
}

export function WorkOrderStatusBadge({ value }: { value: WorkOrderStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ${statusStyles[value]}`}
    >
      {statusLabel[value]}
    </span>
  )
}

export function ReadinessBadge({ ready }: { ready: boolean }) {
  return ready ? (
    <span className="inline-flex items-center gap-1 rounded-md bg-success-soft px-2 py-0.5 text-xs font-medium text-success ring-1 ring-emerald-200/80">
      <span className="size-1.5 rounded-full bg-success" aria-hidden />
      Parts ready
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 rounded-md bg-danger-soft px-2 py-0.5 text-xs font-medium text-danger ring-1 ring-red-200/80">
      <span className="size-1.5 rounded-full bg-danger" aria-hidden />
      Shortage
    </span>
  )
}
