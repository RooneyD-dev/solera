import { Link } from 'react-router-dom'
import { ArrowRight, Check, Clock, Leaf, Sparkles, Waves } from 'lucide-react'
import { usePageMeta } from '../hooks/usePageMeta'
import { img, imgAlt } from '../data/images'
import {
  dailyRhythm,
  programmes,
  treatmentSpaces,
  treatments,
  wellnessImages,
  wellnessPillars,
} from '../data/wellness'
import PageHero from '../components/ui/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import QuickEnquiryForm from '../components/ui/QuickEnquiryForm'
import CtaBand from '../components/sections/CtaBand'
import { formatUSD } from '../utils/format'

const pillarIcons = [Leaf, Sparkles, Waves]

export default function Wellness() {
  usePageMeta({
    title: 'Spa & Wellness',
    description:
      'Wellness at SOLÉRA, a fictional private island resort in the Maldives: overwater spa pavilions, island botanical rituals, sunrise yoga, restorative programmes and a slower rhythm.',
    image: '/images/hero-wellness.jpg',
    path: '/wellness',
  })

  const interestOptions = [
    ...treatments.map((t) => t.name),
    ...programmes.map((p) => `${p.name} programme · ${p.nights}`),
    'General wellness enquiry',
  ]

  return (
    <>
      <PageHero
        image={wellnessImages.hero}
        kicker="Spa & Wellness"
        title={
          <>
            The quiet luxury
            <br />
            of being looked after.
          </>
        }
        subtitle="Overwater treatment pavilions, a sunrise yoga shala and a garden spa devoted to unhurried rest. Nothing here is rushed — least of all you."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Wellness' }]}
      >
        <nav aria-label="Wellness sections" className="flex flex-wrap gap-x-7 gap-y-3">
          <a href="#spaces" className="link-line text-ivory hover:text-champagne">The spa</a>
          <a href="#treatments" className="link-line text-ivory hover:text-champagne">Treatments</a>
          <a href="#programmes" className="link-line text-ivory hover:text-champagne">Programmes</a>
          <a href="#enquire" className="link-line text-ivory hover:text-champagne">Enquiries</a>
        </nav>
      </PageHero>

      {/* Intro & pillars */}
      <section className="section bg-ivory">
        <div className="container-x">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="relative order-2 lg:order-1 lg:col-span-6" data-reveal="left">
              <figure className="overflow-hidden bg-forest-deep">
                <img
                  src={img(wellnessImages.spa[1])}
                  alt={imgAlt(wellnessImages.spa[1])}
                  loading="lazy"
                  className="aspect-[5/4] w-full object-cover"
                />
              </figure>
              <figure className="absolute -bottom-8 right-4 hidden w-48 overflow-hidden border-[6px] border-ivory shadow-xl sm:block md:right-8 md:w-56">
                <img
                  src={img(wellnessImages.yoga[2])}
                  alt={imgAlt(wellnessImages.yoga[2])}
                  loading="lazy"
                  className="aspect-square w-full object-cover"
                />
              </figure>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-6" data-reveal="right">
              <p className="eyebrow text-forest/70">The philosophy</p>
              <h2 className="display display-1 mt-5 text-charcoal">
                Rest is not
                <br />
                a reward.
                <br />
                It is a rhythm.
              </h2>
              <p className="lead mt-6 text-charcoal/70">
                A stay at SOLÉRA is shaped as much by how you feel as by what you do. The spa exists to help you slow
                down — with warm hands, island botanicals and space to simply be.
              </p>
              <ul className="mt-8 space-y-5">
                {wellnessPillars.map((p, i) => {
                  const Icon = pillarIcons[i] ?? Leaf
                  return (
                    <li key={p.title} className="flex gap-4 border-t border-charcoal/12 pt-5">
                      <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest/8 text-forest">
                        <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-serif text-[1.35rem] font-medium leading-tight text-charcoal">{p.title}</h3>
                        <p className="mt-1.5 text-[0.9rem] font-light leading-relaxed text-charcoal/65">{p.text}</p>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Spaces */}
      <section id="spaces" className="section scroll-mt-28 bg-shell">
        <div className="container-x">
          <SectionHeading
            eyebrow="The spaces"
            title="Places set apart for quiet."
            intro="Treatment spaces are positioned among gardens and over the water, away from the comings and goings of the island."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {treatmentSpaces.map((space, i) => (
              <article key={space.title} className="group flex flex-col bg-ivory" data-reveal="up">
                <div className="overflow-hidden bg-forest-deep">
                  <img
                    src={img(space.image)}
                    alt={imgAlt(space.image)}
                    loading="lazy"
                    className="img-zoom aspect-[4/3] w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <span className="font-serif text-2xl font-light text-charcoal/35">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="display display-3 mt-2 text-charcoal">{space.title}</h3>
                  <p className="mt-3 text-[0.9rem] font-light leading-[1.85] text-charcoal/65">{space.text}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4" data-reveal="up">
            {wellnessImages.spa.map((key) => (
              <figure key={key} className="overflow-hidden bg-forest-deep">
                <img
                  src={img(key)}
                  alt={imgAlt(key)}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-[1.4s] [transition-timing-function:var(--ease-silk)] hover:scale-[1.04]"
                />
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Treatments */}
      <section id="treatments" className="section scroll-mt-28 bg-ivory">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4" data-reveal="up">
              <p className="eyebrow text-forest/70">Treatments &amp; rituals</p>
              <h2 className="display display-1 mt-5 text-charcoal">
                Shaped by
                <br />
                island hands.
              </h2>
              <p className="lead mt-6 text-charcoal/70">
                Oils, scrubs and infusions are made in small batches on the island using coconut, frangipani, sea salt
                and herbs from the garden.
              </p>
              <p className="mt-5 text-[0.8rem] italic leading-relaxed text-charcoal/50">
                Prices are illustrative, in US dollars, for the fictional concept. Treatments are available to guests
                aged 16 and over unless otherwise noted.
              </p>
              <div className="mt-8 overflow-hidden">
                <img
                  src={img(wellnessImages.yoga[0])}
                  alt={imgAlt(wellnessImages.yoga[0])}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 lg:col-start-6" data-reveal="up">
              <ul className="border-t border-charcoal/14">
                {treatments.map((t) => (
                  <li
                    key={t.name}
                    className="grid gap-2 border-b border-charcoal/14 py-6 sm:grid-cols-[1fr_auto] sm:gap-x-8"
                  >
                    <div>
                      <h3 className="font-serif text-[1.55rem] font-medium leading-tight text-charcoal md:text-[1.75rem]">
                        {t.name}
                      </h3>
                      <p className="mt-1.5 max-w-xl text-[0.9rem] font-light leading-[1.8] text-charcoal/65">
                        {t.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-5 sm:flex-col sm:items-end sm:justify-start sm:gap-1 sm:pt-1">
                      <span className="font-serif text-2xl font-medium leading-none text-forest">
                        {formatUSD(t.price)}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[0.62rem] font-medium uppercase tracking-[0.2em] text-charcoal/45">
                        <Clock size={12} aria-hidden="true" />
                        {t.duration}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link to="/wellness#enquire" className="btn btn-primary">
                  Enquire about a treatment
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
                <span className="text-[0.78rem] font-light text-charcoal/50">
                  Treatments can be taken in the spa or in your villa.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programmes */}
      <section id="programmes" className="section scroll-mt-28 relative overflow-hidden bg-forest-deep text-ivory">
        <div className="pointer-events-none absolute inset-0 opacity-[0.09] [background:radial-gradient(ellipse_at_85%_5%,#B69B70_0,transparent_42%),radial-gradient(ellipse_at_5%_95%,#F5F1E8_0,transparent_40%)]" />
        <div className="container-x relative">
          <SectionHeading
            tone="light"
            eyebrow="Wellness programmes"
            title="A slower week, gently guided."
            intro="For those who want to return home with more than a tan. Each programme is a starting point — your therapist and host will adapt it to how you feel."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {programmes.map((p) => (
              <article
                key={p.name}
                className="flex flex-col border border-ivory/14 bg-ivory/[0.045] p-7 md:p-8"
                data-reveal="up"
              >
                <p className="eyebrow text-champagne">{p.nights}</p>
                <h3 className="display display-3 mt-3 text-ivory">{p.name}</h3>
                <p className="mt-3 text-[0.92rem] font-light leading-[1.85] text-ivory/70">{p.summary}</p>
                <ul className="mt-6 flex-1 border-t border-ivory/12 pt-5">
                  {p.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5 py-1.5 text-[0.86rem] font-light text-ivory/75">
                      <Check size={14} aria-hidden="true" className="mt-1 shrink-0 text-champagne" />
                      {inc}
                    </li>
                  ))}
                </ul>
                <Link to="/wellness#enquire" className="link-line mt-7 text-ivory hover:text-champagne">
                  Enquire about {p.name}
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
          <p className="mt-6 text-[0.72rem] italic leading-relaxed text-ivory/40">
            Programmes, inclusions and durations are illustrative for the fictional concept and are arranged around
            your stay.
          </p>

          {/* Daily rhythm */}
          <div className="mt-16 border-t border-ivory/12 pt-12 md:mt-20">
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <p className="eyebrow text-champagne">A day of wellness</p>
                <h3 className="display display-2 mt-4 text-ivory">An invitation, not a timetable.</h3>
                <p className="mt-4 max-w-md text-[0.93rem] font-light leading-[1.85] text-ivory/65">
                  Sessions are optional and open to all guests. Sign up the evening before, or simply wander by.
                </p>
                <div className="mt-7 overflow-hidden border border-ivory/12">
                  <img
                    src={img(wellnessImages.yoga[3])}
                    alt={imgAlt(wellnessImages.yoga[3])}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
              </div>
              <ol className="lg:col-span-7 lg:col-start-6">
                {dailyRhythm.map((r) => (
                  <li
                    key={r.time}
                    className="grid grid-cols-[76px_1fr] items-baseline gap-5 border-t border-ivory/12 py-5 last:border-b sm:grid-cols-[110px_1fr_auto] sm:gap-7"
                  >
                    <span className="font-serif text-2xl font-light text-champagne">{r.time}</span>
                    <span className="font-serif text-[1.4rem] font-medium text-ivory">{r.label}</span>
                    <span className="col-start-2 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-ivory/45 sm:col-start-auto sm:text-right">
                      {r.place}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry */}
      <section id="enquire" className="section scroll-mt-28 bg-ivory">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4" data-reveal="up">
              <p className="eyebrow text-forest/70">Spa enquiries</p>
              <h2 className="display display-2 mt-4 text-charcoal">
                Begin with
                <br />
                a slower breath.
              </h2>
              <p className="mt-5 text-[0.95rem] font-light leading-[1.9] text-charcoal/65">
                Share a treatment or programme that speaks to you, and a preferred day. On the real island, our spa
                team would help you choose what fits.
              </p>
              <p className="mt-5 border-l-2 border-champagne pl-5 text-[0.86rem] font-light leading-relaxed text-charcoal/60">
                This is a demonstration form. Nothing is transmitted or stored and no appointment is held.
              </p>
              <div className="mt-8 flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-charcoal/45">
                <Sparkles size={14} aria-hidden="true" className="text-forest" />
                Quiet, by design
              </div>
            </div>
            <div className="lg:col-span-8" data-reveal="up">
              <QuickEnquiryForm
                title="Spa & wellness enquiry"
                intro="Select a treatment or programme, add a preferred date and send your demonstration enquiry."
                interests={interestOptions}
                submitLabel="Send wellness enquiry"
              />
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Stay well"
        title="Rest is waiting for you."
        text="Pair a wellness programme with a villa overlooking the lagoon, and let the island set the pace."
        primaryLabel="Plan your stay"
        primaryTo="/reservations"
      />
    </>
  )
}
