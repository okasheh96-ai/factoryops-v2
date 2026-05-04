import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { inventory } from '../data/mockData'
import type { InventoryItem } from '../data/types'
import { getInventoryStockStatus, inventoryStatusRank } from '../lib/inventoryStatus'

function rowClass(status: ReturnType<typeof getInventoryStockStatus>) {
  if (status === 'critical') return 'bg-red-50/90'
  if (status === 'low_threshold') return 'bg-amber-50/80'
  return ''
}

function stockColor(status: ReturnType<typeof getInventoryStockStatus>) {
  if (status === 'critical') return 'text-red-700'
  if (status === 'low_threshold') return 'text-amber-800'
  return 'text-emerald-700'
}

export function Inventory() {
  const [query, setQuery] = useState('')
  const [reorderNotice, setReorderNotice] = useState<string | null>(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const rows = !q
      ? [...inventory]
      : inventory.filter(
          (r) => r.name.toLowerCase().includes(q) || r.sku.toLowerCase().includes(q),
        )
    return rows.sort((a, b) => {
      const ra = inventoryStatusRank(getInventoryStockStatus(a))
      const rb = inventoryStatusRank(getInventoryStockStatus(b))
      if (ra !== rb) return ra - rb
      return a.name.localeCompare(b.name)
    })
  }, [query])

  function handleReorder(item: InventoryItem) {
    setReorderNotice(item.name)
    window.setTimeout(() => setReorderNotice(null), 2500)
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-ink">Inventory</h1>
        <p className="mt-1 text-sm text-muted">Tied to the parts gate on every work order.</p>
      </div>

      <label htmlFor="inv-search" className="sr-only">
        Search
      </label>
      <input
        id="inv-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search name or SKU…"
        className="w-full rounded-xl border border-border bg-surface py-2.5 px-4 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
      />

      {reorderNotice && (
        <p className="rounded-lg border border-primary/30 bg-primary-soft px-3 py-2 text-sm text-primary">
          Reorder queued: <strong>{reorderNotice}</strong> (demo).
        </p>
      )}

      <div className="overflow-hidden rounded-xl border border-border bg-surface">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-canvas text-[11px] font-semibold uppercase tracking-wide text-muted">
            <tr>
              <th className="px-4 py-3">Part</th>
              <th className="px-4 py-3 text-right">Stock</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.map((row) => {
              const status = getInventoryStockStatus(row)
              const critical = status === 'critical'
              return (
                <tr key={row.sku} className={rowClass(status)}>
                  <td className="px-4 py-3">
                    <p className="font-medium text-ink">{row.name}</p>
                    <p className="text-[11px] text-muted">{row.sku}</p>
                    {row.usedInLabel && (
                      <p className="mt-1.5 text-[11px] font-medium text-ink">
                        Used in: <span className="text-muted">{row.usedInLabel}</span>
                      </p>
                    )}
                  </td>
                  <td className={`px-4 py-3 text-right text-lg font-semibold tabular-nums ${stockColor(status)}`}>
                    {row.qtyOnHand}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-col items-end gap-1.5 sm:flex-row sm:justify-end">
                      <button
                        type="button"
                        onClick={() => handleReorder(row)}
                        className="rounded-lg border border-border px-2.5 py-1 text-xs font-semibold text-ink hover:border-primary hover:text-primary"
                      >
                        Reorder
                      </button>
                      {(critical || row.alertIdForWo || row.usedInLabel) && (
                        <Link
                          to={
                            row.alertIdForWo
                              ? `/work-orders/new?alert=${encodeURIComponent(row.alertIdForWo)}`
                              : '/work-orders/new'
                          }
                          className="rounded-lg bg-primary px-2.5 py-1 text-center text-xs font-semibold text-white hover:bg-blue-700"
                        >
                          Create work order
                        </Link>
                      )}
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <p className="px-4 py-8 text-center text-sm text-muted">No match.</p>
        )}
      </div>
    </div>
  )
}
