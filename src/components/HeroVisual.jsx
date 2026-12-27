import { useEffect, useRef, useState } from 'react'

/**
 * Lithos signature hero mechanic, adapted for AppScribe:
 * a cursor-following spotlight reveals a second image through a soft
 * circular canvas mask over the base image. Orange accents from the
 * reference are replaced with Acid Lime in the surrounding UI.
 */

const BG_IMAGE_1 =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_195923_b0ba8ace-1d1d-4f2c-9a28-1ab84b330680.png&w=1280&q=85'
const BG_IMAGE_2 =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_201152_bba90a12-bf12-459f-91f0-51f237dbaf3b.png&w=1280&q=85'

const SPOTLIGHT_R = 260

function RevealLayer({ image, cursorX, cursorY }) {
  const canvasRef = useRef(null)
  const revealRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const reveal = revealRef.current
    if (!canvas || !reveal) return
    const parent = reveal.parentElement
    const resize = () => {
      canvas.width = parent ? parent.clientWidth : window.innerWidth
      canvas.height = parent ? parent.clientHeight : window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    const reveal = revealRef.current
    if (!canvas || !reveal) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    const gradient = ctx.createRadialGradient(cursorX, cursorY, 0, cursorX, cursorY, SPOTLIGHT_R)
    gradient.addColorStop(0, 'rgba(255,255,255,1)')
    gradient.addColorStop(0.4, 'rgba(255,255,255,1)')
    gradient.addColorStop(0.6, 'rgba(255,255,255,0.75)')
    gradient.addColorStop(0.75, 'rgba(255,255,255,0.4)')
    gradient.addColorStop(0.88, 'rgba(255,255,255,0.12)')
    gradient.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = gradient
    ctx.beginPath()
    ctx.arc(cursorX, cursorY, SPOTLIGHT_R, 0, Math.PI * 2)
    ctx.fill()
    const mask = `url(${canvas.toDataURL()})`
    reveal.style.webkitMaskImage = mask
    reveal.style.maskImage = mask
    reveal.style.webkitMaskSize = '100% 100%'
    reveal.style.maskSize = '100% 100%'
  }, [cursorX, cursorY])

  return (
    <>
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0" style={{ display: 'none' }} />
      <div
        ref={revealRef}
        className="pointer-events-none absolute inset-0 z-30 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${image})`, filter: 'hue-rotate(42deg) saturate(0.95) brightness(1.02)' }}
        aria-hidden="true"
      />
    </>
  )
}

export default function HeroVisual() {
  const wrapRef = useRef(null)
  const mouse = useRef({ x: -999, y: -999 })
  const smooth = useRef({ x: -999, y: -999 })
  const rafRef = useRef(null)
  const [cursorPos, setCursorPos] = useState({ x: -999, y: -999 })

  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return
    const host = wrap.parentElement || wrap
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Resting spotlight over the peak so the reveal shows before first move
    const r = wrap.getBoundingClientRect()
    mouse.current = { x: r.width * 0.58, y: r.height * 0.55 }
    smooth.current = { ...mouse.current }
    setCursorPos({ ...mouse.current })

    if (reduced) return

    const onMove = (e) => {
      const rect = wrap.getBoundingClientRect()
      mouse.current = { x: e.clientX - rect.left, y: e.clientY - rect.top }
      kick()
    }
    let running = false
    const loop = () => {
      smooth.current.x += (mouse.current.x - smooth.current.x) * 0.1
      smooth.current.y += (mouse.current.y - smooth.current.y) * 0.1
      setCursorPos({ x: smooth.current.x, y: smooth.current.y })
      const dx = Math.abs(mouse.current.x - smooth.current.x)
      const dy = Math.abs(mouse.current.y - smooth.current.y)
      if (dx > 0.3 || dy > 0.3) {
        rafRef.current = requestAnimationFrame(loop)
      } else {
        running = false
        rafRef.current = null
      }
    }
    const kick = () => {
      if (!running) {
        running = true
        rafRef.current = requestAnimationFrame(loop)
      }
    }
    host.addEventListener('mousemove', onMove, { passive: true })
    kick()
    return () => {
      host.removeEventListener('mousemove', onMove)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <div ref={wrapRef} className="pointer-events-none absolute inset-0 overflow-hidden bg-black" aria-hidden="true">
      {/* Base image */}
      <div
        className="hero-zoom absolute inset-0 z-10 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${BG_IMAGE_1})`, filter: 'hue-rotate(42deg) saturate(0.82) brightness(0.94)' }}
      />
      {/* Reveal image through spotlight mask */}
      <RevealLayer image={BG_IMAGE_2} cursorX={cursorPos.x} cursorY={cursorPos.y} />
      {/* Soft lime glow trailing the spotlight */}
      <div
        className="pointer-events-none absolute z-40 h-[520px] w-[520px] rounded-full"
        style={{
          left: cursorPos.x - 260,
          top: cursorPos.y - 260,
          background:
            'radial-gradient(circle, rgba(198,241,53,0.14) 0%, rgba(198,241,53,0.05) 45%, transparent 68%)',
        }}
      />
    </div>
  )
}
