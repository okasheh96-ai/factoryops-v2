export const WO_CREATE_MACHINES = [
  { id: 'cnc-press-3', label: 'CNC Press #3' },
  { id: 'injection-2', label: 'Injection Machine #2' },
  { id: 'conveyor-a', label: 'Conveyor' },
] as const

export type WoCreateMachineId = (typeof WO_CREATE_MACHINES)[number]['id']

export const WO_CREATE_TECHNICIANS = [
  { id: 'ahmed', label: 'Ahmed (Senior)' },
  { id: 'khaled', label: 'Khaled (Junior)' },
] as const

export type WoCreateTechId = (typeof WO_CREATE_TECHNICIANS)[number]['id']

export type WoCreatePriority = 'low' | 'medium' | 'high'

export interface BomLine {
  key: string
  name: string
  qtyRequired: number
  qtyOnHand: number
}

/** Live storeroom snapshot for the parts intelligence panel (per-asset BOM). */
export const BOM_BY_MACHINE: Record<WoCreateMachineId, BomLine[]> = {
  'cnc-press-3': [
    { key: 'hydraulic-filter', name: 'Hydraulic Filter', qtyRequired: 1, qtyOnHand: 0 },
    { key: 'bearing-a', name: 'Bearing A', qtyRequired: 5, qtyOnHand: 24 },
  ],
  'injection-2': [
    { key: 'bearing-a', name: 'Bearing A', qtyRequired: 5, qtyOnHand: 24 },
    { key: 'hydraulic-filter', name: 'Hydraulic Filter', qtyRequired: 1, qtyOnHand: 0 },
    { key: 'drive-belt', name: 'Drive Belt', qtyRequired: 2, qtyOnHand: 12 },
  ],
  'conveyor-a': [
    { key: 'drive-belt', name: 'Drive Belt', qtyRequired: 2, qtyOnHand: 12 },
    { key: 'sensor-kit', name: 'Proximity sensor kit', qtyRequired: 1, qtyOnHand: 0 },
  ],
}

export function getBomForMachine(machineId: WoCreateMachineId) {
  return BOM_BY_MACHINE[machineId]
}

export function bomHasShortfall(lines: BomLine[]) {
  return lines.some((l) => l.qtyOnHand < l.qtyRequired)
}

export function bomHasZeroOnHandLine(lines: BomLine[]) {
  return lines.some((l) => l.qtyRequired > 0 && l.qtyOnHand === 0)
}

/** Map dashboard alert → default machine on the create screen. */
export function defaultMachineForAlert(alertId: string | null): WoCreateMachineId {
  if (alertId === 'cnc-hydraulic' || alertId === 'cnc-press-3') return 'cnc-press-3'
  if (
    alertId === 'job-delay-parts' ||
    alertId === 'injection-molding-2' ||
    alertId === 'hydraulic-filter'
  ) {
    return 'injection-2'
  }
  return 'cnc-press-3'
}
