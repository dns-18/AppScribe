import { useEffect } from 'react'

/**
 * Reveal-on-scroll for the whole website.
 * Watches every [data-reveal] element plus panels/cards inside <main>,
 * on every route, including content added later (posts loading in).
 * Elements already in view stay visible; below-fold elements fade,
 * rise and un-blur as they enter. Reduced motion: everything visible.
 */
export function useGlobalReveal(pathname) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const selector =
      'main [data-reveal], main .panel, main .panel-elevated, main article, footer .grid > div'
    const seen = new WeakSet()

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            const el = entry.target
            el.style.transitionDelay = `${Math.min(i * 70, 280)}ms`
            el.classList.add('reveal-in')
            io.unobserve(el)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    )

    const scan = () => {
      document.querySelectorAll(selector).forEach((el) => {
        if (seen.has(el)) return
        seen.add(el)
        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight * 0.94) {
          el.classList.add('reveal-in')
        } else {
          el.classList.add('reveal-init')
          io.observe(el)
          // Safety net: never leave content hidden
          setTimeout(() => el.classList.add('reveal-in'), 5000)
        }
      })
    }

    const raf = requestAnimationFrame(scan)
    const mo = new MutationObserver(() => scan())
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      cancelAnimationFrame(raf)
      mo.disconnect()
      io.disconnect()
    }
  }, [pathname])
}
