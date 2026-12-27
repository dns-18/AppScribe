import { useLayoutEffect } from 'react'
import { gsap, ScrollTrigger } from '../lib/gsap'

export function useScrollReveal(scopeRef, deps = []) {
  useLayoutEffect(() => {
    if (!scopeRef.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const items = scopeRef.current.querySelectorAll('[data-reveal]')
      if (!items.length) return

      // Only hide elements that start below the fold — anything already
      // in view stays visible even if ScrollTrigger never fires.
      const belowFold = Array.from(items).filter(
        (el) => el.getBoundingClientRect().top > window.innerHeight * 0.92
      )
      if (!belowFold.length) return

      gsap.set(belowFold, { opacity: 0, y: 28, scale: 0.985 })

      ScrollTrigger.batch(belowFold, {
        start: 'top 92%',
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            ease: 'power3.out',
            stagger: 0.08,
            overwrite: true,
          }),
      })

      // Safety net: never leave content hidden.
      const safety = setTimeout(() => {
        gsap.to(belowFold, { opacity: 1, y: 0, scale: 1, duration: 0.4, overwrite: 'auto' })
      }, 4000)
      return () => clearTimeout(safety)
    }, scopeRef)

    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
