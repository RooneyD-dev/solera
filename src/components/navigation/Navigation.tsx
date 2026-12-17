import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowRight, Menu, X } from 'lucide-react'
import { CONTACT, NAV_LINKS } from '../../data/site'
import { useScrollLock } from '../../hooks/useScrollLock'

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useScrollLock(open)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    closeButtonRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const solid = scrolled && !open

  return (
    <>
      <header
        className={[
          'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,color,box-shadow] duration-500',
          solid
            ? 'border-b border-charcoal/10 bg-ivory/95 text-charcoal shadow-[0_10px_40px_-30px_rgba(18,21,19,0.55)] backdrop-blur-md'
            : 'border-b border-transparent bg-transparent text-ivory',
        ].join(' ')}
      >
        <div className="mx-auto flex h-20 w-full max-w-[1480px] items-center justify-between gap-6 px-6 md:px-10 xl:h-24 xl:px-14">
          <Link
            to="/"
            aria-label="SOLÉRA — home"
            className="group flex shrink-0 flex-col leading-none"
          >
            <span className="font-serif text-[1.65rem] font-medium tracking-[0.34em] md:text-[1.85rem]">
              SOLÉRA
            </span>
            <span className="mt-1 pl-[0.2em] text-[0.52rem] font-medium tracking-[0.42em] opacity-70">
              PRIVATE ISLAND · MALDIVES
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-7 xl:flex 2xl:gap-9">
            {NAV_LINKS.map((link) => (
              <NavLink key={link.to} to={link.to} className="nav-link">
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/reservations"
              className={[
                'btn hidden !min-h-[44px] !px-6 !py-3 md:inline-flex',
                solid ? 'btn-primary' : 'btn-ghost-light',
              ].join(' ')}
            >
              Reservations
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              className={[
                'inline-flex h-11 w-11 items-center justify-center border transition-colors xl:hidden',
                solid ? 'border-charcoal/25 hover:bg-charcoal hover:text-ivory' : 'border-ivory/40 hover:bg-ivory hover:text-forest',
              ].join(' ')}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              <Menu size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="menu-enter fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-forest-deep text-ivory"
        >
          <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background:radial-gradient(circle_at_80%_10%,#F5F1E8_0,transparent_45%),radial-gradient(circle_at_10%_90%,#B69B70_0,transparent_40%)]" />
          <div className="relative mx-auto flex w-full max-w-[1480px] items-center justify-between px-6 py-6 md:px-10">
            <Link to="/" onClick={() => setOpen(false)} className="flex flex-col leading-none" aria-label="SOLÉRA — home">
              <span className="font-serif text-[1.65rem] font-medium tracking-[0.34em]">SOLÉRA</span>
              <span className="mt-1 pl-[0.2em] text-[0.52rem] font-medium tracking-[0.42em] opacity-70">
                PRIVATE ISLAND · MALDIVES
              </span>
            </Link>
            <button
              ref={closeButtonRef}
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center border border-ivory/35 transition-colors hover:bg-ivory hover:text-forest"
              aria-label="Close menu"
              onClick={() => {
                setOpen(false)
                menuButtonRef.current?.focus()
              }}
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile" className="relative mx-auto flex w-full max-w-[1480px] flex-1 flex-col px-6 pb-10 pt-4 md:px-10">
            <ul className="flex flex-col">
              {NAV_LINKS.map((link, i) => (
                <li key={link.to} className="border-b border-ivory/12">
                  <NavLink
                    to={link.to}
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline justify-between py-4 font-serif text-[2rem] leading-tight text-ivory/90 transition-colors hover:text-champagne md:text-[2.5rem]"
                  >
                    <span>{link.label}</span>
                    <span className="font-sans text-[0.62rem] tracking-[0.28em] text-ivory/40">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link to="/reservations" onClick={() => setOpen(false)} className="btn btn-light w-full sm:w-auto">
                Begin your enquiry
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <a href={`mailto:${CONTACT.email}`} className="text-sm text-ivory/70 underline-offset-4 hover:underline">
                {CONTACT.email}
              </a>
            </div>
            <p className="mt-6 max-w-md text-xs leading-relaxed text-ivory/45">
              SOLÉRA is a fictional concept property created as a design demonstration. Contact details are
              placeholders and enquiry forms are simulated.
            </p>
          </nav>
        </div>
      )}
    </>
  )
}
