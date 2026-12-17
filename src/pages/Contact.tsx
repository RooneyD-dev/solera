import { useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { usePageMeta } from '../hooks/usePageMeta'
import { CONTACT } from '../data/site'
import PageHero from '../components/ui/PageHero'
import { isValidEmail } from '../utils/format'

type Values = {
  name: string
  email: string
  subject: string
  message: string
}

type Errors = Partial<Record<keyof Values, string>>

const SUBJECTS = [
  'General enquiry about a stay',
  'Reservations & villa availability',
  'Dining & private celebrations',
  'Wellness & spa',
  'Experiences & yachting',
  'Press & media',
  'Something else',
]

const QUICK_LINKS = [
  { label: 'Plan a stay', to: '/reservations' },
  { label: 'Villas & residences', to: '/accommodation' },
  { label: 'Experiences', to: '/experiences' },
  { label: 'Dining', to: '/dining' },
]

export default function Contact() {
  usePageMeta({
    title: 'Contact',
    description:
      'Contact SOLÉRA, a fictional private island resort concept in the Maldives. Send a demonstration message, explore placeholder contact details, or reach out via WhatsApp.',
    image: '/images/hero-contact.jpg',
    path: '/contact',
  })

  const [values, setValues] = useState<Values>({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [attempted, setAttempted] = useState(false)
  const [submitted, setSubmitted] = useState<Values | null>(null)
  const order: (keyof Values)[] = ['name', 'email', 'subject', 'message']
  const formTopRef = useRef<HTMLDivElement>(null)

  const set = (key: keyof Values, value: string) => {
    setValues((v) => ({ ...v, [key]: value }))
    setErrors((e) => {
      if (!e[key]) return e
      const next = { ...e }
      delete next[key]
      return next
    })
  }

  const validate = (v: Values): Errors => {
    const e: Errors = {}
    if (v.name.trim().length < 2) e.name = 'Please tell us your name.'
    if (!isValidEmail(v.email)) e.email = 'Please enter a valid email address.'
    if (!v.subject) e.subject = 'Please choose a subject.'
    if (v.message.trim().length < 10) e.message = 'Please write a message of at least 10 characters.'
    if (v.message.length > 1500) e.message = 'Please keep your message under 1,500 characters.'
    return e
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setAttempted(true)
    const next = validate(values)
    setErrors(next)
    const first = order.find((k) => next[k])
    if (first) {
      document.getElementById(`contact-${first}`)?.focus()
      return
    }
    setSubmitted({ ...values })
  }

  const errorCount = Object.keys(errors).length

  return (
    <>
      <PageHero
        image="hero-contact"
        kicker="Contact"
        title={
          <>
            We would love
            <br />
            to hear from you.
          </>
        }
        subtitle="Whether you are dreaming of a quiet week on the lagoon, planning a celebration, or simply curious about the SOLÉRA concept, our island team would be delighted to help you imagine it."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      />

      <section className="section bg-ivory">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Contact info */}
            <div className="lg:col-span-5" data-reveal="up">
              <p className="eyebrow text-forest/70">Get in touch</p>
              <h2 className="display display-2 mt-4 text-charcoal">
                A conversation,
                <br />
                at your pace.
              </h2>
              <p className="lead mt-5 max-w-md text-charcoal/70">
                On a real island, a single host would look after you from first question to final farewell. Here, the
                same spirit shapes how we would talk about your stay.
              </p>

              <div className="mt-9 border border-charcoal/10 bg-white p-6 md:p-7">
                <p className="inline-flex items-center gap-2 border border-forest/20 bg-forest/[0.06] px-3 py-2 text-[0.6rem] font-medium uppercase tracking-[0.22em] text-forest">
                  Demonstration details · placeholders
                </p>
                <ul className="mt-6 space-y-6">
                  <li className="flex gap-4">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest/8 text-forest">
                      <Mail size={17} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-charcoal/45">
                        Reservations &amp; stays
                      </p>
                      <a
                        href={`mailto:${CONTACT.email}`}
                        className="mt-1 block break-all font-serif text-[1.3rem] font-medium text-charcoal transition-colors hover:text-forest"
                      >
                        {CONTACT.email}
                      </a>
                      <p className="mt-1 text-[0.76rem] font-light text-charcoal/50">
                        Example domain — not a monitored inbox.
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest/8 text-forest">
                      <Phone size={17} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-charcoal/45">
                        Telephone
                      </p>
                      <p className="mt-1 font-serif text-[1.3rem] font-medium text-charcoal">{CONTACT.phone}</p>
                      <p className="mt-1 text-[0.76rem] font-light text-charcoal/50">
                        Demonstration number · not connected.
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest/8 text-forest">
                      <MessageCircle size={17} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-charcoal/45">
                        WhatsApp
                      </p>
                      <a
                        href={CONTACT.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-2 font-serif text-[1.3rem] font-medium text-charcoal transition-colors hover:text-forest"
                      >
                        Message the island team
                        <ArrowRight size={15} aria-hidden="true" />
                      </a>
                      <p className="mt-1 text-[0.76rem] font-light text-charcoal/50">
                        Opens WhatsApp with a placeholder number (+960 000 0000).
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest/8 text-forest">
                      <MapPin size={17} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-charcoal/45">
                        Find us
                      </p>
                      <p className="mt-1 font-serif text-[1.3rem] font-medium leading-snug text-charcoal">
                        {CONTACT.location}
                      </p>
                      <p className="mt-1 text-[0.76rem] font-light text-charcoal/50">
                        Press &amp; partnerships: {CONTACT.pressEmail}
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="mt-8">
                <p className="eyebrow text-forest/70">Popular starting points</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {QUICK_LINKS.map((l) => (
                    <Link
                      key={l.to}
                      to={l.to}
                      className="inline-flex min-h-[44px] items-center gap-2 border border-charcoal/15 px-4 text-[0.66rem] font-medium uppercase tracking-[0.18em] text-charcoal/70 transition-colors hover:border-forest hover:bg-forest hover:text-ivory"
                    >
                      {l.label}
                      <ArrowRight size={12} aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-7" data-reveal="up" ref={formTopRef}>
              <div className="border border-charcoal/10 bg-white p-6 shadow-[0_30px_70px_-50px_rgba(18,21,19,0.4)] sm:p-9 md:p-11">
                {submitted ? (
                  <div role="status" aria-live="polite">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-forest text-ivory">
                      <Check size={22} aria-hidden="true" />
                    </span>
                    <p className="eyebrow mt-6 text-forest/70">Demonstration message</p>
                    <h2 className="display display-2 mt-3 text-charcoal">
                      Thank you, {submitted.name.trim().split(' ')[0]}.
                    </h2>
                    <p className="mt-5 max-w-2xl text-[0.96rem] font-light leading-[1.9] text-charcoal/75">
                      Your message has been checked in your browser. Because SOLÉRA is a fictional concept,{' '}
                      <strong className="font-medium text-charcoal">nothing was transmitted, stored or received</strong>{' '}
                      and no one will reply. A live resort would normally respond within one business day.
                    </p>
                    <dl className="mt-7 border-t border-charcoal/12 text-sm">
                      <div className="grid gap-1 border-b border-charcoal/12 py-3.5 sm:grid-cols-[120px_1fr] sm:gap-5">
                        <dt className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-charcoal/45">From</dt>
                        <dd className="font-light text-charcoal/80">
                          {submitted.name} · {submitted.email}
                        </dd>
                      </div>
                      <div className="grid gap-1 border-b border-charcoal/12 py-3.5 sm:grid-cols-[120px_1fr] sm:gap-5">
                        <dt className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-charcoal/45">Subject</dt>
                        <dd className="font-light text-charcoal/80">{submitted.subject}</dd>
                      </div>
                      <div className="grid gap-1 border-b border-charcoal/12 py-3.5 sm:grid-cols-[120px_1fr] sm:gap-5">
                        <dt className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-charcoal/45">Message</dt>
                        <dd className="whitespace-pre-wrap break-words font-light leading-relaxed text-charcoal/80">
                          {submitted.message}
                        </dd>
                      </div>
                    </dl>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => {
                          setSubmitted(null)
                          setAttempted(false)
                          setErrors({})
                        }}
                      >
                        Write another message
                      </button>
                      <Link to="/reservations" className="btn btn-outline">
                        Plan a stay instead
                      </Link>
                    </div>
                  </div>
                ) : (
                  <>
                    <p className="eyebrow text-forest/70">Send a message</p>
                    <h2 className="display display-2 mt-3 text-charcoal">How can we help?</h2>
                    <p className="mt-3 max-w-xl text-[0.93rem] font-light leading-relaxed text-charcoal/60">
                      This is a demonstration form. Your message is validated locally in the browser and is never
                      sent, stored or read by anyone.
                    </p>

                    {attempted && errorCount > 0 && (
                      <div
                        role="alert"
                        className="mt-6 border border-[#9A3B2E]/35 bg-[#9A3B2E]/[0.06] p-4 text-[0.86rem] leading-relaxed text-[#7A2418]"
                      >
                        Please review the {errorCount} highlighted {errorCount === 1 ? 'field' : 'fields'} below.
                      </div>
                    )}

                    <form onSubmit={onSubmit} noValidate className="mt-8 grid gap-x-6 gap-y-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-name" className="label">
                          Full name <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          className="field"
                          autoComplete="name"
                          placeholder="Your name"
                          value={values.name}
                          onChange={(e) => set('name', e.target.value)}
                          aria-invalid={errors.name ? 'true' : undefined}
                          aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        />
                        {errors.name && (
                          <p id="contact-name-error" className="field-error">
                            {errors.name}
                          </p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="contact-email" className="label">
                          Email address <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          className="field"
                          autoComplete="email"
                          placeholder="you@example.com"
                          value={values.email}
                          onChange={(e) => set('email', e.target.value)}
                          aria-invalid={errors.email ? 'true' : undefined}
                          aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        />
                        {errors.email && (
                          <p id="contact-email-error" className="field-error">
                            {errors.email}
                          </p>
                        )}
                      </div>
                      <div className="sm:col-span-2">
                        <label htmlFor="contact-subject" className="label">
                          Subject <span aria-hidden="true">*</span>
                        </label>
                        <select
                          id="contact-subject"
                          className="field"
                          value={values.subject}
                          onChange={(e) => set('subject', e.target.value)}
                          aria-invalid={errors.subject ? 'true' : undefined}
                          aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                        >
                          <option value="">Please select a subject</option>
                          {SUBJECTS.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                        {errors.subject && (
                          <p id="contact-subject-error" className="field-error">
                            {errors.subject}
                          </p>
                        )}
                      </div>
                      <div className="sm:col-span-2">
                        <label htmlFor="contact-message" className="label">
                          Your message <span aria-hidden="true">*</span>
                        </label>
                        <textarea
                          id="contact-message"
                          className="field min-h-[160px] resize-y"
                          placeholder="Tell us a little about what you have in mind — dates, occasion, questions…"
                          value={values.message}
                          onChange={(e) => set('message', e.target.value)}
                          aria-invalid={errors.message ? 'true' : undefined}
                          aria-describedby={errors.message ? 'contact-message-error' : 'contact-message-hint'}
                        />
                        {errors.message ? (
                          <p id="contact-message-error" className="field-error">
                            {errors.message}
                          </p>
                        ) : (
                          <p id="contact-message-hint" className="field-hint">
                            {values.message.length} / 1,500 characters
                          </p>
                        )}
                      </div>
                      <div className="flex flex-col gap-4 border-t border-charcoal/12 pt-6 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                        <p className="max-w-xs text-[0.76rem] leading-relaxed text-charcoal/50">
                          Demonstration only — nothing is transmitted or stored. Please do not include sensitive
                          personal or financial information.
                        </p>
                        <button type="submit" className="btn btn-primary shrink-0">
                          Submit demonstration message
                          <ArrowRight size={14} aria-hidden="true" />
                        </button>
                      </div>
                    </form>
                  </>
                )}
              </div>

              <p className="mt-5 flex items-start gap-2.5 text-[0.8rem] font-light leading-relaxed text-charcoal/55">
                <Check size={15} aria-hidden="true" className="mt-0.5 shrink-0 text-forest" />
                Prefer to plan a stay? The{' '}
                <Link to="/reservations" className="underline decoration-forest/30 underline-offset-4 hover:text-forest">
                  reservations page
                </Link>{' '}
                walks through dates, guests and a sample estimate.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
