import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import {
  CONTACT,
  FOOTER_DISCOVER,
  FOOTER_EXPLORE,
  FOOTER_LEGAL,
  IMAGE_CREDIT_NOTE,
  SOCIAL_LINKS,
} from '../../data/site'
import { isValidEmail } from '../../utils/format'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setDone(true)
  }

  return (
    <footer className="relative overflow-hidden bg-forest-deep text-ivory">
      <div className="pointer-events-none absolute inset-0 opacity-[0.08] [background:radial-gradient(ellipse_at_20%_0%,#F5F1E8_0,transparent_45%),radial-gradient(ellipse_at_90%_80%,#B69B70_0,transparent_40%)]" />
      <div className="relative mx-auto w-full max-w-[1480px] px-6 pb-10 pt-20 md:px-10 md:pt-28 xl:px-14">
        <div className="grid gap-14 border-b border-ivory/12 pb-16 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
          <div>
            <p className="eyebrow text-champagne">Stay in the quiet</p>
            <h2 className="display-2 mt-5 max-w-xl text-ivory">
              Letters from the island, sent seldom and savoured slowly.
            </h2>
            <p className="mt-5 max-w-lg text-[0.95rem] font-light leading-relaxed text-ivory/65">
              Seasonal notes on island life, new experiences and considered times to visit. No noise, ever.
            </p>

            {done ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-8 max-w-lg border border-champagne/40 bg-ivory/[0.06] p-5 text-sm leading-relaxed text-ivory/80"
              >
                <span className="font-serif text-xl italic text-ivory">Thank you.</span> This is a demonstration
                form — your email address has not been transmitted, stored or subscribed to any list.
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="mt-8 max-w-lg">
                <label htmlFor="footer-email" className="label !text-ivory/60">
                  Email address
                </label>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <input
                    id="footer-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      if (error) setError('')
                    }}
                    placeholder="you@example.com"
                    className="field field-light flex-1"
                    aria-invalid={error ? 'true' : undefined}
                    aria-describedby={error ? 'footer-email-error' : undefined}
                    autoComplete="email"
                  />
                  <button type="submit" className="btn btn-light shrink-0">
                    Subscribe
                    <ArrowRight size={14} aria-hidden="true" />
                  </button>
                </div>
                {error && (
                  <p id="footer-email-error" role="alert" className="mt-2 text-[0.8rem] text-[#F0A090]">
                    {error}
                  </p>
                )}
                <p className="mt-3 text-[0.72rem] leading-relaxed text-ivory/40">
                  Demonstration only. Nothing is sent or stored.
                </p>
              </form>
            )}
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <h3 className="eyebrow !text-[0.62rem] text-ivory/45">Explore</h3>
              <ul className="mt-5 flex flex-col gap-3">
                {FOOTER_EXPLORE.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="text-sm text-ivory/75 transition-colors hover:text-ivory">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="eyebrow !text-[0.62rem] text-ivory/45">Discover</h3>
              <ul className="mt-5 flex flex-col gap-3">
                {FOOTER_DISCOVER.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="text-sm text-ivory/75 transition-colors hover:text-ivory">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h3 className="eyebrow !text-[0.62rem] text-ivory/45">Enquiries</h3>
              <ul className="mt-5 flex flex-col gap-3 text-sm text-ivory/75">
                <li>
                  <Link to="/reservations" className="transition-colors hover:text-ivory">
                    Reservations
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="transition-colors hover:text-ivory">
                    Contact &amp; Press
                  </Link>
                </li>
                <li className="pt-2 text-xs leading-relaxed text-ivory/45">
                  {CONTACT.email}
                  <br />
                  {CONTACT.phone}
                  <br />
                  <span className="italic">(demonstration details)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-8 py-10 md:flex-row md:items-end md:justify-between">
          <Link to="/" className="inline-flex flex-col leading-none" aria-label="SOLÉRA — home">
            <span className="font-serif text-[13vw] font-medium leading-none tracking-[0.14em] text-ivory/90 sm:text-[5rem] lg:text-[6rem]">
              SOLÉRA
            </span>
            <span className="mt-2 text-[0.6rem] font-medium uppercase tracking-[0.42em] text-ivory/45">
              A world apart. Entirely yours.
            </span>
          </Link>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[0.68rem] font-medium uppercase tracking-[0.22em] text-ivory/60 transition-colors hover:text-ivory"
              >
                {s.label}
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-5 border-t border-ivory/12 pt-7 text-[0.72rem] leading-relaxed text-ivory/45 lg:flex-row lg:items-start lg:justify-between">
          <p className="max-w-2xl">
            <span className="text-ivory/70">SOLÉRA is a fictional concept property.</span> It does not accept real
            bookings, payments or enquiries; all forms and contact details on this site are demonstrations.
            {' '}
            {IMAGE_CREDIT_NOTE}{' '}
            <a
              href="https://www.pexels.com/license/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-ivory/25 underline-offset-2 hover:text-ivory/75"
            >
              Pexels License
            </a>
            .
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 lg:justify-end">
            {FOOTER_LEGAL.map((l) => (
              <Link key={l.to} to={l.to} className="transition-colors hover:text-ivory/80">
                {l.label}
              </Link>
            ))}
            <span>© {new Date().getFullYear()} SOLÉRA Concept</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
