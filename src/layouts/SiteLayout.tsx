import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navigation from '../components/navigation/Navigation'
import Footer from '../components/navigation/Footer'
import BackToTop from '../components/navigation/BackToTop'
import WhatsAppButton from '../components/navigation/WhatsAppButton'
import Preloader from '../components/preloader/Preloader'
import { useReveal } from '../hooks/useReveal'

/** Scrolls to a position instantly, bypassing the global smooth-scroll behaviour. */
function jumpTo(top: number) {
  const root = document.documentElement
  const previous = root.style.scrollBehavior
  root.style.scrollBehavior = 'auto'
  window.scrollTo(0, top)
  root.style.scrollBehavior = previous
}

function jumpToElement(id: string) {
  const target = document.getElementById(id)
  if (!target) return
  const root = document.documentElement
  const previous = root.style.scrollBehavior
  root.style.scrollBehavior = 'auto'
  target.scrollIntoView({ block: 'start' })
  root.style.scrollBehavior = previous
}

export default function SiteLayout() {
  const location = useLocation()
  const previousPath = useRef(location.pathname)
  useReveal()

  useEffect(() => {
    const pathChanged = previousPath.current !== location.pathname
    previousPath.current = location.pathname

    // Route changes can coincide with a scroll lock (the preloader curtain is
    // still lifting, or the mobile menu is closing). `window.scrollTo` has no
    // effect while the root element is locked, so retry once it is released.
    let cancelled = false
    const timers: number[] = []
    const later = (fn: () => void, ms: number) => {
      const t = window.setTimeout(() => {
        if (!cancelled) fn()
      }, ms)
      timers.push(t)
    }
    const whenUnlocked = (fn: () => void, tries = 0) => {
      if (cancelled) return
      if (!document.documentElement.classList.contains('no-scroll')) {
        fn()
        return
      }
      if (tries >= 90) return
      later(() => whenUnlocked(fn, tries + 1), 45)
    }

    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1))
      if (pathChanged) whenUnlocked(() => jumpTo(0))
      // Wait for the new route to paint (and any lock to lift), then land
      // precisely on the anchored section, clear of the fixed header.
      later(
        () =>
          whenUnlocked(() => {
            if (pathChanged) jumpTo(0)
            later(() => whenUnlocked(() => jumpToElement(id)), 40)
          }),
        pathChanged ? 120 : 0,
      )
    } else if (pathChanged) {
      whenUnlocked(() => jumpTo(0))
    }

    return () => {
      cancelled = true
      timers.forEach((t) => window.clearTimeout(t))
    }
  }, [location.pathname, location.hash])

  return (
    <>
      <Preloader />
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navigation />
      <main id="main-content" key={location.pathname} className="page-enter min-h-[60vh]">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
      <WhatsAppButton />
    </>
  )
}
