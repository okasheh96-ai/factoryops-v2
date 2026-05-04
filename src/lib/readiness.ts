import type { InventoryItem, ReadinessResult, WorkOrder } from '../data/types'

export function evaluateReadiness(
  workOrder: WorkOrder,
  stock: InventoryItem[],
): ReadinessResult {
  const shortfalls: ReadinessResult['shortfalls'] = []

  for (const req of workOrder.requiredParts) {
    const row = stock.find((i) => i.sku === req.sku)
    const onHand = row?.qtyOnHand ?? 0
    if (onHand < req.qty) {
      shortfalls.push({
        sku: req.sku,
        name: row?.name ?? req.sku,
        needed: req.qty,
        onHand,
      })
    }
  }

  return { ready: shortfalls.length === 0, shortfalls }
}

export function countBlockedWorkOrders(
  orders: WorkOrder[],
  stock: InventoryItem[],
): number {
  return orders.filter((wo) => {
    if (wo.status === 'completed') return false
    return !evaluateReadiness(wo, stock).ready
  }).length
}

export function countReadyToStart(
  orders: WorkOrder[],
  stock: InventoryItem[],
): number {
  return orders.filter((wo) => {
    if (wo.status === 'completed' || wo.status === 'in_progress') return false
    return evaluateReadiness(wo, stock).ready
  }).length
}
