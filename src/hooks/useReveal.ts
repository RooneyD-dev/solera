import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Reveals elements marked with [data-reveal] as they enter the viewport.
 * Re-runs on every route change. Fully disabled for prefers-reduced-motion.
 */
export function useReveal() {
  const { pathname } = useLocation()

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>('main [data-reveal]')
      items.forEach((el) => {
        const rawVariant = el.dataset.reveal || 'up'
        // Horizontal drifts can spill past narrow viewports before their trigger fires.
        const variant = rawVariant !== 'up' && rawVariant !== 'scale' && window.innerWidth < 768 ? 'up' : rawVariant
        const from: gsap.TweenVars = { opacity: 0, duration: 0.95, ease: 'power3.out' }
        if (variant === 'up') from.y = 34
        if (variant === 'left') from.x = -32
        if (variant === 'right') from.x = 32
        if (variant === 'scale') from.scale = 0.96
        gsap.from(el, {
          ...from,
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        })
      })
    })

    // Layout can shift once fonts and images settle.
    const refresh = () => ScrollTrigger.refresh()
    const raf = requestAnimationFrame(refresh)
    window.addEventListener('load', refresh)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('load', refresh)
      ctx.revert()
    }
  }, [pathname])
}
