
/* Hand-built Midnight Cobalt figures — Claude/Linear-style editorial
   diagrams drawn in SVG. No stock imagery, no fake product screenshots. */

const line = '#292F3B'
const cobalt = '#2563EB'
const cobaltSoft = '#3B82F6'
const lime = '#C6F135'
const ink = '#F5F7FA'
const muted = '#697386'

/** The writing desk: an editor window with a live cobalt caret. */
export function EditorFigure({ className = '' }) {
  return (
    <svg viewBox="0 0 560 400" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} role="img" aria-label="Illustration of the AppScribe editor">
      <rect x="30" y="26" width="500" height="348" rx="18" fill="#12151C" stroke={line} />
      <line x1="30" y1="74" x2="530" y2="74" stroke={line} />
      <circle cx="58" cy="50" r="5" fill={cobalt} />
      <circle cx="78" cy="50" r="5" fill="#232936" />
      <circle cx="98" cy="50" r="5" fill="#232936" />
      <rect x="392" y="40" width="112" height="20" rx="10" fill="#101C35" stroke={cobalt} strokeOpacity="0.45" />
      <circle cx="408" cy="50" r="3.5" fill={lime} />
      <text x="420" y="54" fontFamily="Geist Mono, monospace" fontSize="10" letterSpacing="1.5" fill="#9DBEFF">PUBLISHED</text>

      {/* toolbar */}
      <rect x="58" y="92" width="444" height="34" rx="10" fill="#191E28" stroke={line} />
      {['B', 'I', 'H1', 'H2'].map((t, i) => (
        <text key={t} x={82 + i * 44} y="114" fontFamily="Geist, sans-serif" fontSize="13" fontWeight={i === 0 ? 700 : 500} fontStyle={i === 1 ? 'italic' : 'normal'} fill={i === 0 ? ink : muted}>{t}</text>
      ))}
      <rect x="66" y="98" width="30" height="22" rx="6" fill={cobalt} fillOpacity="0.28" />
      <line x1="262" y1="100" x2="262" y2="118" stroke={line} />
      {[0, 1, 2].map((i) => (
        <g key={i} stroke={muted} strokeWidth="2" strokeLinecap="round">
          <line x1="282" y1={104 + i * 6} x2={282 + 18 - i * 5} y2={104 + i * 6} />
        </g>
      ))}
      <text x="438" y="114" fontFamily="Geist Mono, monospace" fontSize="10" fill={muted}>1,248 words</text>

      {/* title + body lines */}
      <rect x="58" y="152" width="300" height="22" rx="6" fill={ink} fillOpacity="0.92" />
      <rect x="58" y="186" width="190" height="22" rx="6" fill={ink} fillOpacity="0.55" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x="58" y={236 + i * 26} width={[444, 408, 432, 250][i]} height="11" rx="5.5" fill="#2A3140" />
      ))}
      <rect x="322" y="314" width="3" height="18" rx="1.5" fill={cobaltSoft} className="animate-caret" />
      <rect x="58" y="340" width="86" height="10" rx="5" fill={cobalt} fillOpacity="0.5" />
    </svg>
  )
}

/** Draft → Review → Publish pipeline. */
export function WorkflowFigure({ className = '' }) {
  const nodes = [
    { x: 70, label: 'DRAFT', sub: 'write freely', accent: muted },
    { x: 280, label: 'REVIEW', sub: 'refine & check', accent: cobaltSoft },
    { x: 490, label: 'PUBLISH', sub: 'live for readers', accent: lime },
  ]
  return (
    <svg viewBox="0 0 560 210" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} role="img" aria-label="Draft, review, publish workflow">
      <line x1="70" y1="78" x2="490" y2="78" stroke={line} strokeWidth="2" />
      <line x1="70" y1="78" x2="490" y2="78" stroke={cobalt} strokeWidth="2" strokeDasharray="4 10" style={{ animation: 'dash-flow 1.6s linear infinite' }} />
      {nodes.map((n, i) => (
        <g key={n.label}>
          <circle cx={n.x} cy="78" r="34" fill="#12151C" stroke={n.accent} strokeWidth="1.5" />
          <circle cx={n.x} cy="78" r="5" fill={n.accent} />
          {i === 2 && <circle cx={n.x} cy="78" r="44" stroke={lime} strokeOpacity="0.25" strokeDasharray="3 6" />}
          <text x={n.x} y="148" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="12" letterSpacing="2.5" fill={ink}>{n.label}</text>
          <text x={n.x} y="170" textAnchor="middle" fontFamily="Geist, sans-serif" fontSize="12" fill={muted}>{n.sub}</text>
        </g>
      ))}
    </svg>
  )
}

/** Document library stack with status chips. */
export function LibraryFigure({ className = '' }) {
  const rows = [
    { y: 44, w: 250, chip: 'PUBLISHED', chipColor: lime },
    { y: 118, w: 200, chip: 'DRAFT', chipColor: muted },
    { y: 192, w: 285, chip: 'PUBLISHED', chipColor: lime },
  ]
  return (
    <svg viewBox="0 0 560 280" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} role="img" aria-label="Illustration of the document library">
      <rect x="60" y="16" width="440" height="248" rx="18" fill="#12151C" stroke={line} />
      {rows.map((r, i) => (
        <g key={i}>
          <rect x="88" y={r.y} width="384" height="56" rx="12" fill={i === 0 ? '#101C35' : '#191E28'} stroke={i === 0 ? cobalt : line} strokeOpacity={i === 0 ? 0.55 : 1} />
          <rect x="108" y={r.y + 14} width={r.w} height="12" rx="6" fill={ink} fillOpacity={i === 0 ? 0.9 : 0.45} />
          <rect x="108" y={r.y + 34} width={r.w * 0.55} height="9" rx="4.5" fill="#2A3140" />
          <circle cx="398" cy={r.y + 28} r="3.5" fill={r.chipColor} />
          <text x="410" y={r.y + 32} fontFamily="Geist Mono, monospace" fontSize="9" letterSpacing="1.2" fill={r.chipColor}>{r.chip}</text>
        </g>
      ))}
    </svg>
  )
}

/** Orbital mark for auth / empty / 404 moments. */
export function OrbitFigure({ className = '' }) {
  return (
    <svg viewBox="0 0 320 320" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} role="img" aria-label="AppScribe orbital mark">
      <circle cx="160" cy="160" r="128" stroke={line} strokeDasharray="3 7" />
      <circle cx="160" cy="160" r="92" stroke={cobalt} strokeOpacity="0.4" />
      <circle cx="160" cy="160" r="56" fill="#101C35" stroke={cobalt} strokeOpacity="0.6" />
      <path d="M138 184L160 132L182 184H170L160 158L150 184H138Z" fill={ink} />
      <circle cx="252" cy="160" r="6" fill={cobaltSoft} />
      <circle cx="160" cy="32" r="5" fill={lime} />
      <circle cx="86" cy="228" r="4" fill={muted} />
      <line x1="160" y1="104" x2="160" y2="68" stroke={line} />
      <line x1="216" y1="160" x2="246" y2="160" stroke={line} />
    </svg>
  )
}
