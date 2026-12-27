import { useEffect, useRef } from 'react'

/**
 * Lithos-inspired cursor spotlight, adapted for AppScribe.
 * Base layer: layered document forms in deep cobalt.
 * Reveal layer: the same forms illuminated in Acid Lime, shown through a
 * soft circular mask that follows the cursor with rAF interpolation.
 * Pointer-events none throughout; disabled on touch / reduced motion.
 */

function DocumentFigure({ lit = false }) {
  const edge = lit ? '#C6F135' : '#2563EB'
  const edgeSoft = lit ? 'rgba(198,241,53,0.7)' : 'rgba(96,150,250,0.85)'
  const page = lit ? '#1C2611' : '#1F2B47'
  const pageAlt = lit ? '#243014' : '#27365A'
  const lineMain = lit ? '#E9F7C8' : '#8FA3C8'
  const lineSoft = lit ? 'rgba(198,241,53,0.75)' : '#5B719E'
  const ink = lit ? '#F5F7FA' : '#D7E1F2'

  return (
    <svg viewBox="0 0 820 820" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full" aria-hidden="true">
      {/* orbit rings */}
      <circle cx="410" cy="410" r="330" stroke={edgeSoft} strokeOpacity="0.35" strokeDasharray="3 9" />
      <circle cx="410" cy="410" r="262" stroke={edgeSoft} strokeOpacity="0.22" />
      <circle cx="672" cy="410" r={lit ? 9 : 6} fill={edge} />
      <circle cx="410" cy="80" r={lit ? 7 : 5} fill={lit ? '#C6F135' : '#3B82F6'} />
      <circle cx="180" cy="600" r="5" fill={edgeSoft} />

      {/* back page */}
      <g transform="rotate(-9 410 430)">
        <rect x="240" y="180" width="340" height="500" rx="26" fill={pageAlt} stroke={edgeSoft} strokeWidth="1.5" />
      </g>
      {/* middle page */}
      <g transform="rotate(6 430 420)">
        <rect x="262" y="168" width="340" height="500" rx="26" fill={page} stroke={edgeSoft} strokeWidth="1.5" />
      </g>
      {/* front page */}
      <g>
        <rect x="250" y="150" width="340" height="500" rx="26" fill={page} stroke={edge} strokeWidth={lit ? 2.5 : 1.5} />
        {/* folded corner */}
        <path d="M530 150 L590 210 L530 210 Z" fill={lit ? 'rgba(198,241,53,0.25)' : 'rgba(37,99,235,0.22)'} stroke={edgeSoft} />
        {/* status pill */}
        <rect x="286" y="188" width="128" height="26" rx="13" fill={lit ? 'rgba(198,241,53,0.14)' : '#101C35'} stroke={edgeSoft} />
        <circle cx="304" cy="201" r="4" fill={edge} />
        <text x="316" y="206" fontFamily="Geist Mono, monospace" fontSize="11" letterSpacing="2" fill={lit ? '#D6F75B' : '#7FA6F5'}>WRITING</text>
        {/* title lines */}
        <rect x="286" y="244" width="238" height="26" rx="8" fill={ink} fillOpacity={lit ? 0.95 : 0.55} />
        <rect x="286" y="284" width="160" height="26" rx="8" fill={lit ? '#C6F135' : '#3D5A96'} />
        {/* body lines */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect
            key={i}
            x="286"
            y={348 + i * 34}
            width={[268, 240, 256, 196, 248, 150][i]}
            height="13"
            rx="6.5"
            fill={i === 3 ? lineMain : lineSoft}
            fillOpacity={lit ? 0.9 : 0.8}
          />
        ))}
        {/* caret */}
        <rect x="452" y="512" width="4" height="24" rx="2" fill={edge} className={lit ? '' : 'animate-caret'} />
        {/* footer chip */}
        <rect x="286" y="584" width="96" height="12" rx="6" fill={edge} fillOpacity={lit ? 0.9 : 0.45} />
      </g>

      {/* floating chips */}
      <g>
        <rect x="96" y="238" width="132" height="52" rx="14" fill={page} stroke={edgeSoft} />
        <circle cx="122" cy="264" r="5" fill={edge} />
        <rect x="138" y="256" width="64" height="9" rx="4.5" fill={lineMain} />
        <rect x="138" y="272" width="42" height="8" rx="4" fill={lineSoft} />
      </g>
      <g>
        <rect x="596" y="520" width="140" height="52" rx="14" fill={page} stroke={edgeSoft} />
        <text x="618" y="544" fontFamily="Geist Mono, monospace" fontSize="12" fill={lit ? '#D6F75B' : '#7FA6F5'}>1,248</text>
        <text x="618" y="562" fontFamily="Geist Mono, monospace" fontSize="9" letterSpacing="1.5" fill={ink} fillOpacity="0.7">WORDS</text>
      </g>
    </svg>
  )
}

export default function HeroVisual() {
  const wrapRef = useRef(null)
  const revealRef = useRef(null)
  const glowRef = useRef(null)
  const figureRef = useRef(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const reveal = revealRef.current
    if (!wrap || !reveal) return

    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const setSpot = (x, y) => {
      // Mask coordinates are relative to the reveal element's own box,
      // so convert from hero-wrap coordinates first.
      const wrapRect = wrap.getBoundingClientRect()
      const revealRect = reveal.getBoundingClientRect()
      const mx = x - (revealRect.left - wrapRect.left)
      const my = y - (revealRect.top - wrapRect.top)
      const mask = `radial-gradient(circle 380px at ${mx}px ${my}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 32%, rgba(0,0,0,0.55) 55%, rgba(0,0,0,0.18) 72%, rgba(0,0,0,0) 88%)`
      reveal.style.webkitMaskImage = mask
      reveal.style.maskImage = mask
      if (glowRef.current) {
        glowRef.current.style.transform = `translate(${x - 300}px, ${y - 300}px)`
      }
    }

    const rect = () => wrap.getBoundingClientRect()
    // Resting position: over the document figure
    setSpot(rect().width * 0.74, rect().height * 0.46)

    if (!fine || reduced) return

    let targetX = rect().width * 0.74
    let targetY = rect().height * 0.46
    let currentX = targetX
    let currentY = targetY
    let raf = null
    let running = false

    const tick = () => {
      currentX += (targetX - currentX) * 0.085
      currentY += (targetY - currentY) * 0.085
      setSpot(currentX, currentY)
      if (figureRef.current) {
        const r = rect()
        const nx = (currentX / r.width - 0.5) * 14
        const ny = (currentY / r.height - 0.5) * 10
        figureRef.current.style.transform = `translate3d(${nx}px, ${ny}px, 0)`
      }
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

    // Listen on the hero section (parent) so text/buttons stay interactive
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
      {/* ambient cobalt wash */}
      <div className="absolute -right-40 top-1/2 h-[42rem] w-[42rem] -translate-y-1/2 rounded-full bg-cobalt/25 blur-3xl" />
      <div className="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-lime/10 blur-3xl" />

      {/* lime glow following the spotlight */}
      <div
        ref={glowRef}
        className="absolute left-0 top-0 h-[600px] w-[600px] rounded-full will-change-transform"
        style={{ background: 'radial-gradient(circle, rgba(198,241,53,0.24) 0%, rgba(198,241,53,0.09) 42%, transparent 68%)' }}
      />

      <div ref={figureRef} className="absolute inset-y-0 right-[-52%] flex w-[min(135vw,840px)] items-center opacity-60 will-change-transform sm:right-[-18%] sm:opacity-85 lg:right-[0%] lg:w-[min(92vw,840px)] lg:opacity-100">
        <div className="relative aspect-square w-full animate-soft-float">
          {/* base layer */}
          <div className="absolute inset-0">
            <DocumentFigure />
          </div>
          {/* reveal layer */}
          <div ref={revealRef} className="absolute inset-0" style={{ filter: 'drop-shadow(0 0 26px rgba(198,241,53,0.35))' }}>
            <DocumentFigure lit />
          </div>
        </div>
      </div>

      {/* readability gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-midnight via-midnight/80 to-midnight/20 lg:via-midnight/45 lg:to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-midnight to-transparent" />
    </div>
  )
}
