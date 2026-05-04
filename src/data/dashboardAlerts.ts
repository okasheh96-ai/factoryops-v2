export type DashboardAlertKind = 'parts' | 'delay'

export interface DashboardAlert {
  id: string
  headline: string
  kind: DashboardAlertKind
  suggestedTitle: string
  suggestedAsset: string
  suggestedDescription: string
}

export const dashboardAlerts: DashboardAlert[] = [
  {
    id: 'cnc-hydraulic',
    headline: 'CNC Press #3 — Missing Hydraulic Filter',
    kind: 'parts',
    suggestedTitle: 'Hydraulic filter service — CNC Press #3',
    suggestedAsset: 'CNC Press #3',
    suggestedDescription: '',
  },
  {
    id: 'job-delay-parts',
    headline: 'Job delayed due to unavailable parts',
    kind: 'delay',
    suggestedTitle: 'Unblock line — parts availability',
    suggestedAsset: 'Production',
    suggestedDescription: '',
  },
]

export function getDashboardAlert(id: string | null) {
  if (!id) return undefined
  return dashboardAlerts.find((a) => a.id === id)
}
