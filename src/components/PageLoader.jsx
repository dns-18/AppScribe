import Logo from './Logo'

function PageLoader() {
  return (
    <div className="flex min-h-[60vh] w-full flex-col items-center justify-center gap-6 py-16" role="status" aria-label="Loading">
      <Logo width="160px" className="animate-pulse" />
      <div className="h-1.5 w-44 overflow-hidden rounded-full bg-surface-elevated">
        <div className="h-full w-1/2 animate-pulse rounded-full bg-gradient-to-r from-cobalt to-lime" />
      </div>
      <p className="mono-label">Loading your desk…</p>
    </div>
  )
}

export default PageLoader
