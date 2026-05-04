import type { InventoryItem } from '../data/types'

export type InventoryStockStatus = 'critical' | 'low_threshold' | 'ok'

/**
 * - critical (red): out of stock, or strictly below minimum — will fail parts gate if WO demands ≥ min.
 * - low_threshold (yellow): on hand equals minimum — reorder window; still risky for concurrent WOs.
 * - ok (green): above minimum.
 */
export function getInventoryStockStatus(item: InventoryItem): InventoryStockStatus {
  const { qtyOnHand: q, reorderPoint: min } = item
  if (q === 0 || q < min) return 'critical'
  if (q === min) return 'low_threshold'
  return 'ok'
}

export function inventoryStatusLabel(status: InventoryStockStatus): string {
  if (status === 'critical') return 'Low stock'
  if (status === 'low_threshold') return 'Low threshold'
  return 'In stock'
}

export function inventoryStatusRank(status: InventoryStockStatus): number {
  if (status === 'critical') return 0
  if (status === 'low_threshold') return 1
  return 2
}
