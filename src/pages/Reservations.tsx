import { useEffect, useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, Info, Minus, Plus } from 'lucide-react'
import { usePageMeta } from '../hooks/usePageMeta'
import { img, imgAlt } from '../data/images'
import { accommodations } from '../data/accommodations'
import PageHero from '../components/ui/PageHero'
import { addDaysISO, formatLongDate, formatUSD, isValidEmail, nightsBetween, todayISO } from '../utils/format'

type FormState = {
  accommodation: string
  arrival: string
  departure: string
  adults: number
  children: number
  name: string
  email: string
  phone: string
  notes: string
}

type FieldKey = keyof FormState
type Errors = Partial<Record<FieldKey, string>>

type Submitted = {
  values: FormState
  staySlug: string
  stayName: string
  nights: number
  guests: number
  total: number
}

const FIELD_ORDER: FieldKey[] = [
  'accommodation',
  'arrival',
  'departure',
  'adults',
  'children',
  'name',
  'email',
  'phone',
  'notes',
]

export default function Reservations() {
  usePageMeta({
    title: 'Reservations',
    description:
      'Begin a demonstration reservation enquiry at SOLÉRA, a fictional private island resort in the Maldives. Choose a villa, dates and guests to see a sample estimate — no real bookings are accepted.',
    image: '/images/hero-reservations.jpg',
    path: '/reservations',
  })

  const [searchParams] = useSearchParams()
  const presetSlug = searchParams.get('accommodation')
  const initialSlug = accommodations.some((a) => a.slug === presetSlug) ? (presetSlug as string) : accommodations[0].slug
  const today = todayISO()

  const [form, setForm] = useState<FormState>({
    accommodation: initialSlug,
    arrival: '',
    departure: '',
    adults: 2,
    children: 0,
    name: '',
    email: '',
    phone: '',
    notes: '',
  })
  const [errors, setErrors] = useState<Errors>({})
  const [attempted, setAttempted] = useState(false)
  const [submitted, setSubmitted] = useState<Submitted | null>(null)

  // Keep the selected villa in sync when arriving from a villa page via ?accommodation=
  useEffect(() => {
    if (presetSlug && accommodations.some((a) => a.slug === presetSlug)) {
      setForm((f) => (f.accommodation === presetSlug ? f : { ...f, accommodation: presetSlug }))
      setSubmitted(null)
    }
  }, [presetSlug])

  const stay = accommodations.find((a) => a.slug === form.accommodation) ?? accommodations[0]
  const guests = form.adults + form.children
  const maxGuests = stay.capacity + 2
  const nights = nightsBetween(form.arrival, form.departure)
  const validRange = nights > 0
  const sampleTotal = validRange ? nights * stay.startingPrice : 0

  const update = <K extends FieldKey>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }))
    setErrors((e) => {
      if (!e[key]) return e
      const next = { ...e }
      delete next[key]
      return next
    })
  }

  const validate = (v: FormState): Errors => {
    const e: Errors = {}
    const chosen = accommodations.find((a) => a.slug === v.accommodation)
    if (!chosen) {
      e.accommodation = 'Please choose a villa or residence.'
      return e
    }

    if (!v.arrival) {
      e.arrival = 'Please choose an arrival date.'
    } else if (v.arrival < today) {
      e.arrival = 'Arrival cannot be in the past.'
    }

    if (!v.departure) {
      e.departure = 'Please choose a departure date.'
    } else if (v.arrival && v.departure <= v.arrival) {
      e.departure = 'Departure must be at least one night after arrival.'
    }

    if (v.adults < 1) {
      e.adults = 'At least one adult is required.'
    } else if (v.adults + v.children > chosen.capacity + 2) {
      e.adults = `${chosen.name} can accommodate up to ${chosen.capacity + 2} guests (including up to two extra beds on request). Please choose a larger residence or reduce the party size.`
    }

    if (v.children < 0) e.children = 'Children cannot be negative.'
    if (v.children > 4) e.children = 'For more than four children, please contact the island team.'

    if (v.name.trim().length < 2) e.name = 'Please enter your full name.'
    if (!isValidEmail(v.email)) e.email = 'Please enter a valid email address.'
    if (v.phone.trim() && !/^[+()\-.\s\d]{6,20}$/.test(v.phone.trim())) {
      e.phone = 'Please enter a valid phone number or leave this field blank.'
    }
    if (v.notes.length > 1000) e.notes = 'Please keep your notes under 1,000 characters.'

    return e
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setAttempted(true)
    const nextErrors = validate(form)
    setErrors(nextErrors)
    const firstKey = FIELD_ORDER.find((k) => nextErrors[k])
    if (firstKey) {
      document.getElementById(`res-${firstKey}`)?.focus()
      return
    }
    setSubmitted({
      values: { ...form },
      staySlug: stay.slug,
      stayName: stay.name,
      nights: nightsBetween(form.arrival, form.departure),
      guests: form.adults + form.children,
      total: nightsBetween(form.arrival, form.departure) * stay.startingPrice,
    })
  }

  const errorCount = Object.keys(errors).length
  const minDeparture = form.arrival ? addDaysISO(form.arrival, 1) : today

  return (
    <>
      <PageHero
        image="hero-reservations"
        kicker="Reservations"
        title={
          <>
            Begin your
            <br />
            escape.
          </>
        }
        subtitle="Tell us when you would like to arrive, which villa has caught your eye and who will be joining you. We will show you how your stay might take shape, with a sample estimate."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Reservations' }]}
      >
        <p className="inline-flex items-center gap-2 border border-ivory/25 bg-forest-deep/40 px-4 py-2.5 text-[0.64rem] font-medium uppercase tracking-[0.2em] text-ivory/80 backdrop-blur-sm">
          <Info size={13} aria-hidden="true" className="text-champagne" />
          Demonstration enquiry · no real booking is created
        </p>
      </PageHero>

      <section className="section bg-ivory">
        <div className="container-x">
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* ------------------------------ Form / success ------------------------------ */}
            <div className="lg:col-span-7">
              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="border border-charcoal/10 bg-white p-6 shadow-[0_30px_70px_-50px_rgba(18,21,19,0.4)] sm:p-9 md:p-11"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-forest text-ivory">
                    <Check size={22} aria-hidden="true" />
                  </span>
                  <p className="eyebrow mt-6 text-forest/70">Demonstration summary</p>
                  <h2 className="display display-2 mt-3 text-charcoal">
                    Thank you, {submitted.values.name.trim().split(' ')[0]}.
                  </h2>
                  <p className="mt-5 max-w-2xl text-[0.97rem] font-light leading-[1.9] text-charcoal/75">
                    Your enquiry has been validated in your browser and the sample estimate below is ready to review.
                  </p>
                  <div className="mt-5 flex items-start gap-3 border-l-2 border-champagne bg-shell/70 p-4 text-[0.86rem] leading-relaxed text-charcoal/75">
                    <Info size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-forest" />
                    <p>
                      <strong className="font-medium text-charcoal">Nothing was sent, stored or booked.</strong> SOLÉRA
                      is a fictional concept property and cannot accept real reservations. No email or confirmation
                      has been issued, and no villa, table or date is being held.
                    </p>
                  </div>

                  <dl className="mt-8 border-t border-charcoal/12">
                    {[
                      ['Villa', submitted.stayName],
                      ['Arrival', formatLongDate(submitted.values.arrival)],
                      ['Departure', formatLongDate(submitted.values.departure)],
                      ['Nights', `${submitted.nights} ${submitted.nights === 1 ? 'night' : 'nights'}`],
                      [
                        'Guests',
                        `${submitted.values.adults} ${submitted.values.adults === 1 ? 'adult' : 'adults'}${
                          submitted.values.children > 0
                            ? `, ${submitted.values.children} ${submitted.values.children === 1 ? 'child' : 'children'}`
                            : ''
                        }`,
                      ],
                      ['Sample estimate', `${formatUSD(submitted.total)} USD`],
                      ['Name', submitted.values.name],
                      ['Email', submitted.values.email],
                      ['Phone', submitted.values.phone || 'Not provided'],
                      ['Notes', submitted.values.notes || 'None'],
                    ].map(([label, value]) => (
                      <div
                        key={label}
                        className="grid gap-1 border-b border-charcoal/12 py-3.5 sm:grid-cols-[160px_1fr] sm:gap-6"
                      >
                        <dt className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-charcoal/45 sm:pt-0.5">
                          {label}
                        </dt>
                        <dd className="break-words text-[0.92rem] font-light text-charcoal/80">{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-4 text-[0.76rem] italic leading-relaxed text-charcoal/50">
                    Estimate = {submitted.nights} × {formatUSD(stay.startingPrice)} nightly rate from. Taxes, service,
                    transfers and experiences are excluded. This is not a quotation.
                  </p>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => {
                        setSubmitted(null)
                        setErrors({})
                        setAttempted(false)
                        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
                        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
                      }}
                    >
                      Edit this enquiry
                    </button>
                    <Link to={`/accommodation/${submitted.staySlug}`} className="btn btn-outline">
                      View {submitted.stayName}
                    </Link>
                    <Link to="/experiences" className="btn btn-outline">
                      Browse experiences
                    </Link>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={onSubmit}
                  noValidate
                  className="border border-charcoal/10 bg-white p-6 shadow-[0_30px_70px_-50px_rgba(18,21,19,0.4)] sm:p-9 md:p-10"
                  aria-label="Demonstration reservation enquiry"
                >
                  <p className="eyebrow text-forest/70">Your stay</p>
                  <h2 className="display display-2 mt-3 text-charcoal">Shape your escape.</h2>
                  <p className="mt-3 max-w-xl text-[0.93rem] font-light leading-relaxed text-charcoal/60">
                    All fields marked with an asterisk are required. Your details are validated locally and never
                    leave this browser tab.
                  </p>

                  {attempted && errorCount > 0 && (
                    <div
                      role="alert"
                      className="mt-6 border border-[#9A3B2E]/35 bg-[#9A3B2E]/[0.06] p-4 text-[0.86rem] leading-relaxed text-[#7A2418]"
                    >
                      Please review the {errorCount} highlighted {errorCount === 1 ? 'field' : 'fields'} below before
                      continuing.
                    </div>
                  )}

                  {/* Accommodation */}
                  <div className="mt-8">
                    <label htmlFor="res-accommodation" className="label">
                      Villa or residence <span aria-hidden="true">*</span>
                    </label>
                    <select
                      id="res-accommodation"
                      className="field"
                      value={form.accommodation}
                      onChange={(e) => update('accommodation', e.target.value)}
                      aria-invalid={errors.accommodation ? 'true' : undefined}
                      aria-describedby={errors.accommodation ? 'res-accommodation-error' : undefined}
                    >
                      {accommodations.map((a) => (
                        <option key={a.slug} value={a.slug}>
                          {a.name} · from {formatUSD(a.startingPrice)} / night
                        </option>
                      ))}
                    </select>
                    {errors.accommodation && (
                      <p id="res-accommodation-error" className="field-error">
                        {errors.accommodation}
                      </p>
                    )}
                    <p className="field-hint">
                      {stay.capacityLabel} · {stay.bedrooms} {stay.bedrooms === 1 ? 'bedroom' : 'bedrooms'} ·{' '}
                      {stay.areaLabel} · {stay.location}
                    </p>
                  </div>

                  {/* Dates */}
                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="res-arrival" className="label">
                        Arrival <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="res-arrival"
                        type="date"
                        className="field"
                        min={today}
                        value={form.arrival}
                        onChange={(e) => update('arrival', e.target.value)}
                        aria-invalid={errors.arrival ? 'true' : undefined}
                        aria-describedby={errors.arrival ? 'res-arrival-error' : 'res-arrival-hint'}
                      />
                      {errors.arrival ? (
                        <p id="res-arrival-error" className="field-error">
                          {errors.arrival}
                        </p>
                      ) : (
                        <p id="res-arrival-hint" className="field-hint">
                          Check-in from 14:00
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="res-departure" className="label">
                        Departure <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="res-departure"
                        type="date"
                        className="field"
                        min={minDeparture}
                        value={form.departure}
                        onChange={(e) => update('departure', e.target.value)}
                        aria-invalid={errors.departure ? 'true' : undefined}
                        aria-describedby={errors.departure ? 'res-departure-error' : 'res-departure-hint'}
                      />
                      {errors.departure ? (
                        <p id="res-departure-error" className="field-error">
                          {errors.departure}
                        </p>
                      ) : (
                        <p id="res-departure-hint" className="field-hint">
                          Check-out by 12:00
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Guests */}
                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <div>
                      <span id="res-adults-label" className="label">
                        Adults <span aria-hidden="true">*</span>
                      </span>
                      <div
                        id="res-adults"
                        role="group"
                        aria-labelledby="res-adults-label"
                        tabIndex={-1}
                        aria-invalid={errors.adults ? 'true' : undefined}
                        aria-describedby={errors.adults ? 'res-adults-error' : 'res-adults-hint'}
                        className={[
                          'flex min-h-[48px] items-center justify-between border bg-white/70 px-2 outline-none',
                          errors.adults ? 'border-[#9A3B2E]' : 'border-charcoal/20',
                        ].join(' ')}
                      >
                        <button
                          type="button"
                          className="inline-flex h-11 w-11 items-center justify-center border border-charcoal/15 text-charcoal transition-colors hover:bg-forest hover:text-ivory disabled:pointer-events-none disabled:opacity-30"
                          onClick={() => update('adults', Math.max(1, form.adults - 1))}
                          disabled={form.adults <= 1}
                          aria-label="Decrease adults"
                        >
                          <Minus size={15} aria-hidden="true" />
                        </button>
                        <span className="font-serif text-2xl font-medium text-charcoal" aria-live="polite">
                          {form.adults}
                        </span>
                        <button
                          type="button"
                          className="inline-flex h-11 w-11 items-center justify-center border border-charcoal/15 text-charcoal transition-colors hover:bg-forest hover:text-ivory disabled:pointer-events-none disabled:opacity-30"
                          onClick={() => update('adults', Math.min(6, form.adults + 1))}
                          disabled={form.adults >= 6}
                          aria-label="Increase adults"
                        >
                          <Plus size={15} aria-hidden="true" />
                        </button>
                      </div>
                      {errors.adults ? (
                        <p id="res-adults-error" className="field-error">
                          {errors.adults}
                        </p>
                      ) : (
                        <p id="res-adults-hint" className="field-hint">
                          Ages 13 and over
                        </p>
                      )}
                    </div>

                    <div>
                      <span id="res-children-label" className="label">
                        Children
                      </span>
                      <div
                        id="res-children"
                        role="group"
                        aria-labelledby="res-children-label"
                        tabIndex={-1}
                        aria-invalid={errors.children ? 'true' : undefined}
                        aria-describedby={errors.children ? 'res-children-error' : 'res-children-hint'}
                        className={[
                          'flex min-h-[48px] items-center justify-between border bg-white/70 px-2 outline-none',
                          errors.children ? 'border-[#9A3B2E]' : 'border-charcoal/20',
                        ].join(' ')}
                      >
                        <button
                          type="button"
                          className="inline-flex h-11 w-11 items-center justify-center border border-charcoal/15 text-charcoal transition-colors hover:bg-forest hover:text-ivory disabled:pointer-events-none disabled:opacity-30"
                          onClick={() => update('children', Math.max(0, form.children - 1))}
                          disabled={form.children <= 0}
                          aria-label="Decrease children"
                        >
                          <Minus size={15} aria-hidden="true" />
                        </button>
                        <span className="font-serif text-2xl font-medium text-charcoal" aria-live="polite">
                          {form.children}
                        </span>
                        <button
                          type="button"
                          className="inline-flex h-11 w-11 items-center justify-center border border-charcoal/15 text-charcoal transition-colors hover:bg-forest hover:text-ivory disabled:pointer-events-none disabled:opacity-30"
                          onClick={() => update('children', Math.min(4, form.children + 1))}
                          disabled={form.children >= 4}
                          aria-label="Increase children"
                        >
                          <Plus size={15} aria-hidden="true" />
                        </button>
                      </div>
                      {errors.children ? (
                        <p id="res-children-error" className="field-error">
                          {errors.children}
                        </p>
                      ) : (
                        <p id="res-children-hint" className="field-hint">
                          Ages 0–12 · up to 2 extra beds on request where the villa allows
                        </p>
                      )}
                    </div>
                  </div>
                  <p className="mt-3 text-[0.76rem] text-charcoal/50">
                    This villa accommodates up to {maxGuests} guests including extra beds. Party size selected:{' '}
                    <span className="font-medium text-charcoal/75">{guests}</span>.
                  </p>

                  {/* Details */}
                  <div className="mt-9 border-t border-charcoal/12 pt-8">
                    <p className="eyebrow text-forest/70">Your details</p>
                    <h3 className="display display-3 mt-2 text-charcoal">So we can reply.</h3>
                  </div>

                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="res-name" className="label">
                        Full name <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="res-name"
                        type="text"
                        className="field"
                        autoComplete="name"
                        placeholder="Your full name"
                        value={form.name}
                        onChange={(e) => update('name', e.target.value)}
                        aria-invalid={errors.name ? 'true' : undefined}
                        aria-describedby={errors.name ? 'res-name-error' : undefined}
                      />
                      {errors.name && (
                        <p id="res-name-error" className="field-error">
                          {errors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="res-email" className="label">
                        Email address <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="res-email"
                        type="email"
                        className="field"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) => update('email', e.target.value)}
                        aria-invalid={errors.email ? 'true' : undefined}
                        aria-describedby={errors.email ? 'res-email-error' : undefined}
                      />
                      {errors.email && (
                        <p id="res-email-error" className="field-error">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-5">
                    <label htmlFor="res-phone" className="label">
                      Phone <span className="normal-case tracking-normal text-charcoal/40">(optional)</span>
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      className="field"
                      autoComplete="tel"
                      placeholder="+960 000 0000"
                      value={form.phone}
                      onChange={(e) => update('phone', e.target.value)}
                      aria-invalid={errors.phone ? 'true' : undefined}
                      aria-describedby={errors.phone ? 'res-phone-error' : 'res-phone-hint'}
                    />
                    {errors.phone ? (
                      <p id="res-phone-error" className="field-error">
                        {errors.phone}
                      </p>
                    ) : (
                      <p id="res-phone-hint" className="field-hint">
                        Only used to discuss your stay if you choose to share it.
                      </p>
                    )}
                  </div>

                  <div className="mt-5">
                    <label htmlFor="res-notes" className="label">
                      Anything we should know?{' '}
                      <span className="normal-case tracking-normal text-charcoal/40">(optional)</span>
                    </label>
                    <textarea
                      id="res-notes"
                      className="field min-h-[120px] resize-y"
                      placeholder="Celebrations, dietary needs, preferred arrival time, accessibility requirements…"
                      value={form.notes}
                      onChange={(e) => update('notes', e.target.value)}
                      aria-invalid={errors.notes ? 'true' : undefined}
                      aria-describedby={errors.notes ? 'res-notes-error' : 'res-notes-hint'}
                    />
                    {errors.notes ? (
                      <p id="res-notes-error" className="field-error">
                        {errors.notes}
                      </p>
                    ) : (
                      <p id="res-notes-hint" className="field-hint">
                        {form.notes.length} / 1,000 characters
                      </p>
                    )}
                  </div>

                  <div className="mt-8 flex flex-col gap-4 border-t border-charcoal/12 pt-7 sm:flex-row sm:items-center sm:justify-between">
                    <p className="max-w-sm text-[0.76rem] leading-relaxed text-charcoal/50">
                      Demonstration only. Submitting this form will not send, store or book anything.
                    </p>
                    <button type="submit" className="btn btn-primary shrink-0">
                      Submit demonstration enquiry
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* ------------------------------ Live summary ------------------------------ */}
            <aside className="lg:col-span-5" aria-label="Enquiry summary">
              <div className="lg:sticky lg:top-32">
                <div className="overflow-hidden bg-forest text-ivory">
                  <div className="relative">
                    <img
                      src={img(stay.images[0])}
                      alt={imgAlt(stay.images[0])}
                      className="aspect-[16/10] w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(18,21,19,0.7)_100%)]" />
                    <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                      <p className="eyebrow text-champagne">
                        {stay.index} · {stay.collection}
                      </p>
                      <p className="mt-1 font-serif text-[1.7rem] font-medium leading-tight text-ivory">
                        {stay.name}
                      </p>
                    </div>
                  </div>
                  <div className="p-6 md:p-8">
                    <p className="eyebrow text-ivory/45">Your stay at a glance</p>
                    <dl className="mt-5 space-y-4 border-t border-ivory/15 pt-5 text-sm">
                      <div className="flex items-start justify-between gap-5">
                        <dt className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-ivory/45">Arrival</dt>
                        <dd className="text-right font-light text-ivory/85">
                          {form.arrival ? formatLongDate(form.arrival) : 'Not selected'}
                        </dd>
                      </div>
                      <div className="flex items-start justify-between gap-5">
                        <dt className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-ivory/45">Departure</dt>
                        <dd className="text-right font-light text-ivory/85">
                          {form.departure ? formatLongDate(form.departure) : 'Not selected'}
                        </dd>
                      </div>
                      <div className="flex items-start justify-between gap-5">
                        <dt className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-ivory/45">Nights</dt>
                        <dd className="text-right font-light text-ivory/85">
                          {validRange ? `${nights} ${nights === 1 ? 'night' : 'nights'}` : '—'}
                        </dd>
                      </div>
                      <div className="flex items-start justify-between gap-5">
                        <dt className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-ivory/45">Guests</dt>
                        <dd className="text-right font-light text-ivory/85">
                          {guests} {guests === 1 ? 'guest' : 'guests'}
                        </dd>
                      </div>
                      <div className="flex items-start justify-between gap-5">
                        <dt className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-ivory/45">
                          Nightly rate from
                        </dt>
                        <dd className="text-right font-light text-ivory/85">{formatUSD(stay.startingPrice)}</dd>
                      </div>
                    </dl>

                    <div className="mt-6 border-t border-ivory/15 pt-6">
                      <p className="text-[0.6rem] font-medium uppercase tracking-[0.24em] text-ivory/45">
                        Sample estimate
                      </p>
                      <p className="mt-2 font-serif text-[2.6rem] font-light leading-none text-ivory">
                        {validRange ? formatUSD(sampleTotal) : '—'}
                      </p>
                      <p className="mt-3 text-[0.74rem] font-light leading-relaxed text-ivory/50">
                        {validRange
                          ? `${nights} ${nights === 1 ? 'night' : 'nights'} × ${formatUSD(stay.startingPrice)} starting rate. Excludes taxes, service, transfers and experiences. Not a quotation.`
                          : 'Choose your arrival and departure dates to preview a sample estimate.'}
                      </p>
                    </div>

                    {submitted && (
                      <div className="mt-6 flex items-start gap-2.5 border border-champagne/35 bg-ivory/[0.06] p-4 text-[0.8rem] leading-relaxed text-ivory/75">
                        <Check size={15} aria-hidden="true" className="mt-0.5 shrink-0 text-champagne" />
                        <span>
                          Demonstration complete. <span className="text-ivory/50">No data was sent or stored.</span>
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-4 border border-charcoal/10 bg-shell/60 p-5 text-[0.8rem] font-light leading-relaxed text-charcoal/60">
                  <p className="flex items-start gap-2.5">
                    <Info size={15} aria-hidden="true" className="mt-0.5 shrink-0 text-forest" />
                    <span>
                      SOLÉRA is a fictional private island concept. Sample pricing and availability are illustrative;
                      no real reservation, payment or confirmation is possible through this site.
                    </span>
                  </p>
                  <Link to="/contact" className="link-line mt-4 text-forest hover:text-charcoal !text-[0.64rem]">
                    <ArrowLeft size={13} aria-hidden="true" /> Questions? Contact the team
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
