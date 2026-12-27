import { useEffect, useMemo, useRef } from 'react'

/**
 * Lithos-inspired motion hero, adapted for AppScribe.
 * Full-bleed layered terrain fills the hero. The base layer is dark rock
 * with dim cobalt strata; a second copy with glowing Acid Lime strata is
 * revealed through a soft circular mask that follows the cursor with
 * requestAnimationFrame interpolation. Pointer-events none throughout;
 * static resting glow on touch devices and under prefers-reduced-motion.
 */

// Deterministic pseudo-random so base and lit layers share exact geometry
function seeded(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

// Smooth ridge line across the frame with a high peak left-of-centre,
// like a mountain silhouette sweeping down to the right.
function ridgePoints(seed, baseY, amp, peakX, peakH) {
  const rand = seeded(seed)
  const pts = []
  const steps = 26
  for (let i = 0; i <= steps; i++) {
    const x = (1600 / steps) * i
    const peak = peakH * Math.exp(-Math.pow((x - peakX) / 340, 2))
    const shoulder = peakH * 0.45 * Math.exp(-Math.pow((x - (peakX + 620)) / 420, 2))
    const noise = (rand() - 0.5) * amp + Math.sin(i * 1.7 + seed) * amp * 0.35
    pts.push([x, baseY - peak - shoulder + noise])
  }
  return pts
}

function smoothPath(pts) {
  let d = `M ${pts[0][0]} ${pts[0][1]}`
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, y1] = pts[i]
    const [x2, y2] = pts[i + 1]
    const mx = (x1 + x2) / 2
    const my = (y1 + y2) / 2
    d += ` Q ${x1} ${y1}, ${mx} ${my}`
  }
  const last = pts[pts.length - 1]
  d += ` L ${last[0]} ${last[1]}`
  return d
}

const LAYERS = [
  { seed: 11, baseY: 650, amp: 42, peakX: 430, peakH: 260 },
  { seed: 23, baseY: 720, amp: 50, peakX: 520, peakH: 290 },
  { seed: 37, baseY: 790, amp: 56, peakX: 610, peakH: 310 },
  { seed: 53, baseY: 860, amp: 62, peakX: 700, peakH: 325 },
  { seed: 71, baseY: 930, amp: 68, peakX: 790, peakH: 340 },
]

function TerrainFigure({ lit = false }) {
  const layers = useMemo(
    () =>
      LAYERS.map((layer) => {
        const pts = ridgePoints(layer.seed, layer.baseY, layer.amp, layer.peakX, layer.peakH)
        const edge = smoothPath(pts)
        const fill = `${edge} L 1600 940 L 0 940 Z`
        const strata = [26, 58, 96, 140, 190].map((dy) =>
          smoothPath(pts.map(([x, y]) => [x, y + dy + Math.sin(x / 190 + dy) * 7]))
        )
        return { edge, fill, strata }
      }),
    []
  )

  const fills = lit
    ? ['#10150C', '#131A0E', '#16200F', '#1A2611', '#1F2D13']
    : ['#0D1119', '#101623', '#131B2C', '#162136', '#1A2740']
  const edgeStroke = lit ? '#C6F135' : 'rgba(120,165,250,0.75)'
  const strataStroke = lit ? '#C6F135' : 'rgba(96,140,230,0.55)'

  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
      aria-hidden="true"
    >
      {lit && (
        <defs>
          <filter id="lime-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      )}
      {layers.map((layer, i) => (
        <g key={i}>
          <path d={layer.fill} fill={fills[i]} />
          {layer.strata.map((d, j) => (
            <path
              key={j}
              d={d}
              stroke={strataStroke}
              strokeWidth={lit ? 2.2 - j * 0.3 : 1.4}
              strokeOpacity={lit ? 0.95 - j * 0.16 : 0.5 - j * 0.07}
              filter={lit ? 'url(#lime-glow)' : undefined}
            />
          ))}
          <path
            d={layer.edge}
            stroke={edgeStroke}
            strokeWidth={lit ? 3 : 1.8}
            strokeOpacity={lit ? 1 : 0.85}
            filter={lit ? 'url(#lime-glow)' : undefined}
          />
        </g>
      ))}
      {/* scattered lit specks along the front ridge */}
      {lit &&
        [300, 520, 760, 1010, 1260].map((x, i) => (
          <circle key={x} cx={x} cy={560 + i * 46} r="4" fill="#D6F75B" filter="url(#lime-glow)" />
        ))}
    </svg>
  )
}

export default function HeroVisual() {
  const wrapRef = useRef(null)
  const revealRef = useRef(null)
  const glowRef = useRef(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const reveal = revealRef.current
    if (!wrap || !reveal) return

    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const setSpot = (x, y) => {
      const mask = `radial-gradient(circle 360px at ${x}px ${y}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.94) 30%, rgba(0,0,0,0.6) 52%, rgba(0,0,0,0.2) 70%, rgba(0,0,0,0) 88%)`
      reveal.style.webkitMaskImage = mask
      reveal.style.maskImage = mask
      if (glowRef.current) {
        glowRef.current.style.transform = `translate(${x - 340}px, ${y - 340}px)`
      }
    }

    const rect = () => wrap.getBoundingClientRect()
    // Resting spotlight over the main peak so the glow shows immediately
    setSpot(rect().width * 0.58, rect().height * 0.52)

    if (!fine || reduced) return

    let targetX = rect().width * 0.58
    let targetY = rect().height * 0.52
    let currentX = targetX
    let currentY = targetY
    let raf = null
    let running = false

    const tick = () => {
      currentX += (targetX - currentX) * 0.085
      currentY += (targetY - currentY) * 0.085
      setSpot(currentX, currentY)
      if (Math.abs(targetX - currentX) > 0.4 || Math.abs(targetY - currentY) > 0.4) {
        raf = requestAnimationFrame(tick)
      } else {
        running = false
        raf = null
      }
    }
    const start = () => {
      if (!running) {
        running = true
        raf = requestAnimationFrame(tick)
      }
    }
    const onMove = (event) => {
      const r = rect()
      targetX = event.clientX - r.left
      targetY = event.clientY - r.top
      start()
    }
    const onResize = () => {
      const r = rect()
      targetX = Math.min(targetX, r.width)
      targetY = Math.min(targetY, r.height)
      start()
    }

    const host = wrap.parentElement || wrap
    host.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      host.removeEventListener('pointermove', onMove)
      window.removeEventListener('resize', onResize)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div ref={wrapRef} className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* sky wash */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F18] via-midnight to-midnight" />
      <div className="absolute right-[8%] top-[6%] h-72 w-72 rounded-full bg-cobalt/20 blur-3xl" />

      {/* base terrain */}
      <div className="absolute inset-0">
        <TerrainFigure />
      </div>

      {/* lime glow following the spotlight */}
      <div
        ref={glowRef}
        className="absolute left-0 top-0 h-[680px] w-[680px] rounded-full will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(198,241,53,0.2) 0%, rgba(198,241,53,0.07) 42%, transparent 68%)',
        }}
      />

      {/* glowing terrain revealed by the spotlight */}
      <div ref={revealRef} className="absolute inset-0">
        <TerrainFigure lit />
      </div>

      {/* readability gradients */}
      <div className="absolute inset-0 bg-gradient-to-r from-midnight/88 via-midnight/35 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-midnight/70 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-midnight to-transparent" />
    </div>
  )
}
