import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { img, imgAlt } from '../../data/images'

type CtaBandProps = {
  eyebrow?: string
  title?: string
  text?: string
  primaryLabel?: string
  primaryTo?: string
}

export default function CtaBand({
  eyebrow = 'Your island awaits',
  title = 'A world apart. Entirely yours.',
  text = 'Tell us the shape of your escape — a quiet week for two, a family gathering, a celebration years in the making — and our island team will help you imagine it.',
  primaryLabel = 'Begin your enquiry',
  primaryTo = '/reservations',
}: CtaBandProps) {
  return (
    <section className="relative isolate overflow-hidden bg-forest-deep text-ivory">
      <img
        src={img('cta-bg')}
        alt={imgAlt('cta-bg')}
        loading="lazy"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(18,21,19,0.82)_0%,rgba(18,21,19,0.5)_60%,rgba(18,21,19,0.32)_100%)]" />
      <div className="container-x relative py-24 md:py-32 xl:py-36">
        <div className="max-w-2xl" data-reveal="up">
          <p className="eyebrow text-champagne">{eyebrow}</p>
          <h2 className="display display-1 mt-5 text-ivory">{title}</h2>
          <p className="lead mt-6 text-ivory/75">{text}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link to={primaryTo} className="btn btn-light">
              {primaryLabel}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link to="/contact" className="btn btn-ghost-light">
              Speak with the island team
            </Link>
          </div>
          <p className="mt-6 text-[0.72rem] leading-relaxed text-ivory/45">
            SOLÉRA is a fictional concept. Enquiries are simulated demonstrations and do not create a booking.
          </p>
        </div>
      </div>
    </section>
  )
}
