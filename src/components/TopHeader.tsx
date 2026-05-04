import { useLocation } from 'react-router-dom'

const titles: Record<string, string> = {
  '/': 'Dashboard',
  '/work-orders': 'Work Orders',
  '/machines': 'Machines',
  '/inventory': 'Inventory',
  '/field': 'Field',
  '/reports': 'Reports',
}

export function TopHeader() {
  const { pathname } = useLocation()
  const base = '/' + pathname.split('/')[1]
  const isMachineProfile = pathname.startsWith('/machines/') && pathname !== '/machines'
  const title = pathname.startsWith('/work-orders/new')
    ? 'New work order'
    : isMachineProfile
      ? 'Machine profile'
      : (titles[base] ?? 'FactoryOps')

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-border bg-surface px-6">
      <div>
        <h1 className="text-base font-semibold tracking-tight text-ink">{title}</h1>
        <p className="text-xs text-muted">Northwind Metalworks — Plant 2</p>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden sm:block">
          <label htmlFor="global-search" className="sr-only">
            Search
          </label>
          <div className="relative">
            <svg
              className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              aria-hidden
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
            </svg>
            <input
              id="global-search"
              type="search"
              placeholder="Search assets, WOs, SKUs…"
              className="h-9 w-64 rounded-lg border border-border bg-canvas pl-9 pr-3 text-sm text-ink placeholder:text-muted outline-none ring-primary/30 focus:border-primary focus:ring-2"
            />
          </div>
        </div>
        <button
          type="button"
          className="relative flex size-9 items-center justify-center rounded-lg border border-border bg-canvas text-muted transition hover:border-slate-300 hover:text-ink"
          aria-label="Notifications"
        >
          <svg className="size-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75v-.109V9.75c0-1.036-.224-2.014-.622-2.904a8.9 8.9 0 0 0-2.084-3.004M14.25 18.75v.001m0 0v.001m0 0v.001m0 0v.001m0 0v.001m0 0v.001M9.75 21h4.5a.75.75 0 0 0 .75-.75V18a.75.75 0 0 0-.75-.75H9.75a.75.75 0 0 0-.75.75v2.25c0 .414.336.75.75.75Z"
            />
          </svg>
          <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-danger ring-2 ring-surface" />
        </button>
        <div className="flex items-center gap-2 rounded-lg border border-border bg-canvas py-1 pl-1 pr-3">
          <div className="flex size-8 items-center justify-center rounded-md bg-slate-800 text-xs font-semibold text-white">
            FM
          </div>
          <div className="hidden text-left sm:block">
            <p className="text-xs font-medium text-ink">Jordan Blake</p>
            <p className="text-[11px] text-muted">Factory Manager</p>
          </div>
        </div>
      </div>
    </header>
  )
}
