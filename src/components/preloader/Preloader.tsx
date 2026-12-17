import { useEffect, useRef, useState } from 'react'
import { useScrollLock } from '../../hooks/useScrollLock'

const WORD = ['S', 'O', 'L', 'É', 'R', 'A']

/**
 * First-visit preloader. Progress reflects real readiness (fonts + first hero image)
 * with a minimum display time and a hard safety timeout so it can never trap the page.
 */
export default function Preloader() {
  // Skip the curtain entirely on repeat visits within the session and when
  // reduced motion is requested — avoids an overlay flash and scroll-lock flicker.
  const [done, setDone] = useState(() => {
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true
      return sessionStorage.getItem('solera-preloader-seen') === '1'
    } catch {
      return false
    }
  })
  const [leaving, setLeaving] = useState(false)
  const [progress, setProgress] = useState(0)
  const timers = useRef<number[]>([])

  // Release the page as soon as the curtain starts to lift, so the slide-up
  // never blocks scrolling or route scroll resets.
  useScrollLock(!done && !leaving)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let seen = false
    try {
      seen = sessionStorage.getItem('solera-preloader-seen') === '1'
    } catch {
      seen = false
    }
    if (reduce || seen) {
      setDone(true)
      return
    }

    let active = true
    let assetsReady = false
    const start = performance.now()
    let tick: number | undefined

    const finish = () => {
      if (!active) return
      setProgress(100)
      try {
        sessionStorage.setItem('solera-preloader-seen', '1')
      } catch {
        /* storage unavailable — no-op */
      }
      const t = window.setTimeout(() => {
        if (!active) return
        setLeaving(true)
        const t2 = window.setTimeout(() => active && setDone(true), 950)
        timers.current.push(t2)
      }, 260)
      timers.current.push(t)
    }

    const maybeFinish = () => {
      const elapsed = performance.now() - start
      if (assetsReady && elapsed >= 1300) finish()
    }

    const hero = new Image()
    hero.onload = () => {
      assetsReady = true
      maybeFinish()
    }
    hero.onerror = () => {
      assetsReady = true
      maybeFinish()
    }
    hero.src = '/images/hero-home.jpg'

    const fontsReady = document.fonts?.ready ?? Promise.resolve()
    fontsReady.then(() => {
      if (performance.now() - start >= 1300) maybeFinish()
    })

    // Hard timeout: never hold the site hostage to slow assets.
    timers.current.push(window.setTimeout(finish, 3600))
    const minWait = window.setTimeout(maybeFinish, 1400)
    timers.current.push(minWait)

    tick = window.setInterval(() => {
      if (!active) return
      setProgress((p) => {
        const cap = assetsReady ? 100 : 88
        if (p >= cap) return p
        return Math.min(cap, p + Math.max(1, Math.round((cap - p) * 0.16)))
      })
    }, 90)
    timers.current.push(tick)

    return () => {
      active = false
      timers.current.forEach((t) => {
        window.clearTimeout(t)
        window.clearInterval(t)
      })
      timers.current = []
    }
  }, [])

  if (done) return null

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading SOLÉRA"
      className={[
        'fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ivory text-forest transition-transform duration-[950ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]',
        leaving ? '-translate-y-full' : 'translate-y-0',
      ].join(' ')}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-forest/10">
        <div
          className="h-full bg-champagne transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="eyebrow mb-5 text-forest/55">Private Island · Maldives</p>
      <div className="preloader-word font-serif text-[15vw] font-medium leading-none tracking-[0.14em] sm:text-[7rem] md:text-[8.5rem]" aria-hidden="true">
        {WORD.map((letter, i) => (
          <span key={i} style={{ animationDelay: `${120 + i * 80}ms` }}>
            {letter}
          </span>
        ))}
      </div>
      <div className="mt-6 flex w-56 items-center gap-4">
        <span className="h-px flex-1 bg-forest/15" />
        <span className="font-serif text-xl italic text-forest/70">A world apart</span>
        <span className="h-px flex-1 bg-forest/15" />
      </div>
      <p className="mt-10 text-[0.65rem] font-medium uppercase tracking-[0.32em] text-forest/45" aria-hidden="true">
        {String(progress).padStart(3, '0')} — Preparing your arrival
      </p>
    </div>
  )
}
