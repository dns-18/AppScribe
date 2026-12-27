
function Logo({ width = '140px', className = '', markOnly = false }) {
  if (markOnly) {
    return (
      <svg width={width} viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
        <rect x="2" y="2" width="52" height="52" rx="15" fill="#101C35" stroke="#2563EB" strokeOpacity="0.55" />
        <path d="M16 39L28 14L40 39H33.5L28 26.5L22.5 39H16Z" fill="#F5F7FA" />
        <circle cx="41" cy="15" r="3.5" fill="#C6F135" />
      </svg>
    )
  }
  return (
    <svg width={width} viewBox="0 0 248 56" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} role="img" aria-label="AppScribe">
      <rect x="2" y="2" width="52" height="52" rx="15" fill="#101C35" stroke="#2563EB" strokeOpacity="0.55" />
      <path d="M16 39L28 14L40 39H33.5L28 26.5L22.5 39H16Z" fill="#F5F7FA" />
      <circle cx="41" cy="15" r="3.5" fill="#C6F135" />
      <text x="66" y="37" fontFamily="Geist, Inter, sans-serif" fontSize="25" fontWeight="700" letterSpacing="-0.5" fill="#F5F7FA">
        App<tspan fontWeight="500" fill="#3B82F6">Scribe</tspan>
      </text>
    </svg>
  )
}

export default Logo
