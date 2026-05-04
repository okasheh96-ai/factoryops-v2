export type Priority = 'critical' | 'high' | 'standard' | 'low'

export type WorkOrderStatus =
  | 'draft'
  | 'scheduled'
  | 'parts_blocked'
  | 'ready'
  | 'in_progress'
  | 'completed'

export interface Technician {
  id: string
  name: string
  trade: string
  shift: 'A' | 'B' | 'C'
}

export interface Machine {
  id: string
  name: string
  assetTag: string
  line: string
  manufacturer: string
  model: string
  criticality: 'A' | 'B' | 'C'
  hoursSinceLastPm: number
  healthScore: number
}

export interface InventoryItem {
  sku: string
  name: string
  qtyOnHand: number
  reorderPoint: number
  bin: string
  leadTimeDays: number
  /** Where this spare is consumed (demo). */
  usedInLabel?: string
  /** Pre-filled work order from dashboard alert id. */
  alertIdForWo?: string
}

export interface PartRequirement {
  sku: string
  qty: number
}

export interface WorkOrder {
  id: string
  /** Shown in lists as #1024 */
  queueNumber: number
  /** Shop-floor label for tables (e.g. CNC Press #3) */
  machineLabel?: string
  title: string
  machineId: string
  priority: Priority
  status: WorkOrderStatus
  scheduledStart: string
  estimatedHours: number
  assignedTechIds: string[]
  requiredParts: PartRequirement[]
  procedureRef: string
  notes?: string
}

export interface PartShortfall {
  sku: string
  name: string
  needed: number
  onHand: number
}

export interface ReadinessResult {
  ready: boolean
  shortfalls: PartShortfall[]
}
