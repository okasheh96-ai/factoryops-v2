/** Long-term / narrative fields layered on top of base `Machine` records. */
export interface MachineProfileExtras {
  lastRepairRelative: string
  frequentIssue: string
  linkedParts: string[]
  upcomingMaintenanceRelative: string
  /** Human-readable criticality for managers (overrides A/B/C label when set). */
  criticalityDisplay?: string
  /** Simple YTD rollup for demos — not a full ERP ledger. */
  totalCostYtd: string
  totalCostNote?: string
}

export const MACHINE_PROFILE_EXTRAS: Record<string, MachineProfileExtras> = {
  'cnc-press-3': {
    lastRepairRelative: '2 weeks ago',
    frequentIssue: 'Hydraulic failure',
    linkedParts: ['Hydraulic Filter', 'Bearing A', 'Drive Belt'],
    upcomingMaintenanceRelative: 'Scheduled in 3 days',
    criticalityDisplay: 'High',
    totalCostYtd: '$24,800',
    totalCostNote: 'Parts + labor (est. YTD)',
  },
}

export function getMachineProfileExtras(machineId: string): MachineProfileExtras | undefined {
  return MACHINE_PROFILE_EXTRAS[machineId]
}

export function criticalityToLabel(abc: 'A' | 'B' | 'C'): string {
  if (abc === 'A') return 'High'
  if (abc === 'B') return 'Medium'
  return 'Low'
}
