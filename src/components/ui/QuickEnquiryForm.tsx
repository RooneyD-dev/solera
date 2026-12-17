import { useId, useState, type FormEvent } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { isValidEmail, todayISO } from '../../utils/format'

type QuickEnquiryFormProps = {
  title?: string
  intro?: string
  interests: string[]
  defaultInterest?: string
  submitLabel?: string
}

type Values = {
  name: string
  email: string
  interest: string
  date: string
  guests: string
  notes: string
}

type Errors = Partial<Record<keyof Values, string>>

/**
 * Reusable demonstration enquiry form used on dining, wellness, experiences
 * and destination pages. It validates locally and never sends or stores data.
 */
export default function QuickEnquiryForm({
  title = 'Make an enquiry',
  intro = 'Share a few details and our island team will shape the experience around you.',
  interests,
  defaultInterest,
  submitLabel = 'Send enquiry',
}: QuickEnquiryFormProps) {
  const uid = useId().replace(/:/g, '')
  const initialInterest = defaultInterest && interests.includes(defaultInterest) ? defaultInterest : ''
  const [values, setValues] = useState<Values>({
    name: '',
    email: '',
    interest: initialInterest,
    date: '',
    guests: '2',
    notes: '',
  })
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState<Values | null>(null)

  const set = (key: keyof Values, value: string) => {
    setValues((v) => ({ ...v, [key]: value }))
    setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const validate = (v: Values): Errors => {
    const e: Errors = {}
    if (v.name.trim().length < 2) e.name = 'Please tell us your name.'
    if (!isValidEmail(v.email)) e.email = 'Please enter a valid email address.'
    if (!v.interest) e.interest = 'Please choose an area of interest.'
    if (v.date && v.date < todayISO()) e.date = 'Please choose today or a future date.'
    if (!v.guests) e.guests = 'Please select the number of guests.'
    return e
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    const first = Object.keys(nextErrors)[0]
    if (first) {
      document.getElementById(`${uid}-${first}`)?.focus()
      return
    }
    setSubmitted(values)
  }

  const fieldId = (name: keyof Values) => `${uid}-${name}`

  return (
    <div className="border border-charcoal/10 bg-white/70 p-6 shadow-[0_30px_70px_-50px_rgba(18,21,19,0.4)] sm:p-9 md:p-11">
      {submitted ? (
        <div role="status" aria-live="polite">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-forest text-ivory">
            <Check size={20} aria-hidden="true" />
          </span>
          <h3 className="display display-3 mt-6 text-charcoal">Thank you, {submitted.name.trim().split(' ')[0]}.</h3>
          <p className="mt-4 max-w-2xl text-[0.95rem] font-light leading-[1.85] text-charcoal/75">
            Your demonstration enquiry has been validated locally. <strong className="font-medium text-charcoal">Nothing was sent or stored</strong>, and no table, treatment or experience has been reserved. This form exists to show how an enquiry would feel on the real SOLÉRA site.
          </p>
          <dl className="mt-6 grid gap-4 border-t border-charcoal/10 pt-5 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-charcoal/45">Interest</dt>
              <dd className="mt-1 text-charcoal/80">{submitted.interest}</dd>
            </div>
            <div>
              <dt className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-charcoal/45">Guests</dt>
              <dd className="mt-1 text-charcoal/80">{submitted.guests} guests</dd>
            </div>
            <div>
              <dt className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-charcoal/45">Preferred date</dt>
              <dd className="mt-1 text-charcoal/80">{submitted.date || 'Flexible'}</dd>
            </div>
            <div>
              <dt className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-charcoal/45">Email</dt>
              <dd className="mt-1 break-all text-charcoal/80">{submitted.email}</dd>
            </div>
          </dl>
          <button
            type="button"
            className="btn btn-outline mt-8"
            onClick={() => {
              setSubmitted(null)
              setValues({
                name: '',
                email: '',
                interest: initialInterest,
                date: '',
                guests: '2',
                notes: '',
              })
              setErrors({})
            }}
          >
            Send another enquiry
          </button>
        </div>
      ) : (
        <>
          <p className="eyebrow text-forest/70">Enquiries</p>
          <h3 className="display display-3 mt-3 text-charcoal">{title}</h3>
          <p className="mt-3 max-w-xl text-[0.93rem] leading-relaxed text-charcoal/65">{intro}</p>

          <form onSubmit={onSubmit} noValidate className="mt-8 grid gap-x-6 gap-y-5 sm:grid-cols-2">
            <div>
              <label htmlFor={fieldId('name')} className="label">
                Full name <span aria-hidden="true">*</span>
              </label>
              <input
                id={fieldId('name')}
                type="text"
                className="field"
                autoComplete="name"
                value={values.name}
                onChange={(e) => set('name', e.target.value)}
                aria-invalid={errors.name ? 'true' : undefined}
                aria-describedby={errors.name ? `${fieldId('name')}-error` : undefined}
                placeholder="Your name"
                required
              />
              {errors.name && <p id={`${fieldId('name')}-error`} className="field-error">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor={fieldId('email')} className="label">
                Email address <span aria-hidden="true">*</span>
              </label>
              <input
                id={fieldId('email')}
                type="email"
                className="field"
                autoComplete="email"
                value={values.email}
                onChange={(e) => set('email', e.target.value)}
                aria-invalid={errors.email ? 'true' : undefined}
                aria-describedby={errors.email ? `${fieldId('email')}-error` : undefined}
                placeholder="you@example.com"
                required
              />
              {errors.email && <p id={`${fieldId('email')}-error`} className="field-error">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor={fieldId('interest')} className="label">
                I&apos;m interested in <span aria-hidden="true">*</span>
              </label>
              <select
                id={fieldId('interest')}
                className="field"
                value={values.interest}
                onChange={(e) => set('interest', e.target.value)}
                aria-invalid={errors.interest ? 'true' : undefined}
                aria-describedby={errors.interest ? `${fieldId('interest')}-error` : undefined}
                required
              >
                <option value="">Please select</option>
                {interests.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              {errors.interest && <p id={`${fieldId('interest')}-error`} className="field-error">{errors.interest}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor={fieldId('date')} className="label">
                  Preferred date
                </label>
                <input
                  id={fieldId('date')}
                  type="date"
                  className="field"
                  min={todayISO()}
                  value={values.date}
                  onChange={(e) => set('date', e.target.value)}
                  aria-invalid={errors.date ? 'true' : undefined}
                  aria-describedby={errors.date ? `${fieldId('date')}-error` : `${fieldId('date')}-hint`}
                />
                {errors.date ? (
                  <p id={`${fieldId('date')}-error`} className="field-error">{errors.date}</p>
                ) : (
                  <p id={`${fieldId('date')}-hint`} className="field-hint">Optional</p>
                )}
              </div>
              <div>
                <label htmlFor={fieldId('guests')} className="label">
                  Guests
                </label>
                <select
                  id={fieldId('guests')}
                  className="field"
                  value={values.guests}
                  onChange={(e) => set('guests', e.target.value)}
                >
                  {['1', '2', '3', '4', '5', '6', '7', '8'].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === '1' ? 'guest' : 'guests'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor={fieldId('notes')} className="label">
                Anything we should know? <span className="normal-case tracking-normal text-charcoal/40">(optional)</span>
              </label>
              <textarea
                id={fieldId('notes')}
                className="field min-h-[112px] resize-y"
                value={values.notes}
                onChange={(e) => set('notes', e.target.value)}
                placeholder="Dietary preferences, celebrations, accessibility needs…"
              />
            </div>

            <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-sm text-[0.74rem] leading-relaxed text-charcoal/50">
                Demonstration form: entries stay in your browser and are never transmitted or stored.
              </p>
              <button type="submit" className="btn btn-primary shrink-0">
                {submitLabel}
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            </div>
            <p className="sr-only" aria-live="polite">
              {Object.keys(errors).length > 0 ? 'Please review the highlighted fields.' : ''}
            </p>
          </form>
        </>
      )}
    </div>
  )
}
