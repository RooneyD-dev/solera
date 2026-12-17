import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { usePageMeta } from '../hooks/usePageMeta'
import { img, imgAlt } from '../data/images'
import { experiences, getExperience } from '../data/experiences'
import PageHero from '../components/ui/PageHero'
import QuickEnquiryForm from '../components/ui/QuickEnquiryForm'
import CtaBand from '../components/sections/CtaBand'
import { formatUSD } from '../utils/format'

export default function ExperienceDetail() {
  const { slug } = useParams()
  const exp = getExperience(slug)

  usePageMeta({
    title: exp ? exp.name : 'Experience not found',
    description: exp
      ? `${exp.summary} A curated experience at SOLÉRA, a fictional private island resort in the Maldives.`
      : 'This experience could not be found.',
    image: exp ? `/images/${exp.images[0]}.jpg` : undefined,
    path: exp ? `/experiences/${exp.slug}` : undefined,
  })

  if (!exp) return <Navigate to="/experiences" replace />

  const related = experiences.filter((e) => e.slug !== exp.slug).slice(0, 3)
  const interestOptions = experiences.map((e) => e.name)

  return (
    <>
      <PageHero
        image={exp.images[0]}
        kicker={`${exp.index} · ${exp.category} experience`}
        title={exp.name}
        subtitle={exp.summary}
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Experiences', to: '/experiences' },
          { label: exp.name },
        ]}
        meta={[
          { label: 'Duration', value: exp.duration },
          { label: 'Party size', value: exp.groupLabel },
          { label: 'From', value: `${formatUSD(exp.fromPrice)} USD` },
          { label: 'Best time', value: exp.bestTime },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <a href="#enquire" className="btn btn-light">
            Enquire about this experience
            <ArrowRight size={14} aria-hidden="true" />
          </a>
          <Link to="/experiences" className="btn btn-ghost-light">
            <ArrowLeft size={14} aria-hidden="true" /> All experiences
          </Link>
        </div>
      </PageHero>

      {/* Overview */}
      <section className="section bg-ivory">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7" data-reveal="up">
              <p className="eyebrow text-forest/70">The experience</p>
              <h2 className="display display-2 mt-4 text-charcoal">
                {exp.name}, at your own pace.
              </h2>
              <div className="mt-6 space-y-5">
                {exp.description.map((para, i) => (
                  <p
                    key={i}
                    className={[
                      'font-light leading-[1.95] text-charcoal/70',
                      i === 0 ? 'text-[1.04rem] text-charcoal/80' : 'text-[0.95rem]',
                    ].join(' ')}
                  >
                    {para}
                  </p>
                ))}
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {exp.highlights.map((h) => (
                  <div key={h.title} className="border-t border-charcoal/15 pt-4">
                    <h3 className="font-serif text-xl font-medium leading-tight text-charcoal">{h.title}</h3>
                    <p className="mt-2 text-[0.86rem] font-light leading-relaxed text-charcoal/60">{h.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <aside className="lg:col-span-5" data-reveal="up">
              <div className="bg-forest text-ivory lg:sticky lg:top-32">
                <img
                  src={img(exp.images[1] ?? exp.images[0])}
                  alt={imgAlt(exp.images[1] ?? exp.images[0])}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="p-7 md:p-8">
                  <p className="eyebrow text-champagne">At a glance</p>
                  <h3 className="display display-3 mt-3 text-ivory">{exp.name}</h3>
                  <dl className="mt-6 space-y-4 border-t border-ivory/15 pt-6">
                    {[
                      ['Duration', exp.duration],
                      ['Party size', exp.groupLabel],
                      ['Best time', exp.bestTime],
                    ].map(([label, value]) => (
                      <div key={label} className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-6">
                        <dt className="text-[0.6rem] font-medium uppercase tracking-[0.22em] text-ivory/45">{label}</dt>
                        <dd className="text-[0.88rem] font-light text-ivory/85 sm:text-right">{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-6 flex items-end justify-between border-t border-ivory/15 pt-6">
                    <div>
                      <p className="text-[0.58rem] font-medium uppercase tracking-[0.22em] text-ivory/45">
                        From, per experience
                      </p>
                      <p className="mt-1 font-serif text-3xl font-light leading-none text-ivory">
                        {formatUSD(exp.fromPrice)}
                      </p>
                    </div>
                    <span className="text-[0.65rem] uppercase tracking-[0.2em] text-ivory/45">USD</span>
                  </div>
                  <a href="#enquire" className="btn btn-light mt-6 w-full">
                    Enquire
                    <ArrowRight size={14} aria-hidden="true" />
                  </a>
                  <p className="mt-3 text-center text-[0.68rem] leading-relaxed text-ivory/45">
                    Illustrative pricing for the fictional concept. Enquiries are simulated.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Includes + gallery */}
      <section className="section bg-shell">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5" data-reveal="up">
              <p className="eyebrow text-forest/70">What&apos;s included</p>
              <h2 className="display display-2 mt-4 text-charcoal">Everything you need for the day.</h2>
              <p className="mt-5 text-[0.95rem] font-light leading-[1.9] text-charcoal/65">
                Equipment, guiding and the small comforts are taken care of. Just bring yourself, sun protection and a
                willingness to slow down.
              </p>
              <ul className="mt-7 border-t border-charcoal/12">
                {exp.includes.map((item) => (
                  <li key={item} className="flex items-center gap-3.5 border-b border-charcoal/12 py-4">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forest/10 text-forest">
                      <Check size={13} aria-hidden="true" />
                    </span>
                    <span className="text-[0.93rem] font-light text-charcoal/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7" data-reveal="up">
              <div className="grid grid-cols-2 gap-4">
                {exp.images.slice(1, 3).map((key) => (
                  <figure key={key} className="overflow-hidden bg-forest-deep">
                    <img
                      src={img(key)}
                      alt={imgAlt(key)}
                      loading="lazy"
                      className="img-zoom aspect-[4/5] w-full object-cover"
                    />
                  </figure>
                ))}
              </div>
              <p className="mt-4 text-[0.72rem] italic text-charcoal/45">
                Photography is illustrative of the experience and sourced from Pexels.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry */}
      <section id="enquire" className="section scroll-mt-28 bg-ivory">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4" data-reveal="up">
              <p className="eyebrow text-forest/70">Enquire</p>
              <h2 className="display display-2 mt-4 text-charcoal">
                Make it part
                <br />
                of your stay.
              </h2>
              <p className="mt-5 text-[0.95rem] font-light leading-[1.9] text-charcoal/65">
                Let us know when you would like to go and who will be joining you. On the real island, our team would
                reply with availability and help tailor the details.
              </p>
              <p className="mt-5 border-l-2 border-champagne pl-5 text-[0.86rem] font-light leading-relaxed text-charcoal/60">
                This is a fictional demonstration form. Your details are validated in the browser only and are never
                sent, stored or shared.
              </p>
            </div>
            <div className="lg:col-span-8" data-reveal="up">
              <QuickEnquiryForm
                title={`Enquire about ${exp.name}`}
                intro="This demonstration form shows how an experience enquiry would feel. Nothing is transmitted."
                interests={interestOptions}
                defaultInterest={exp.name}
                submitLabel="Send experience enquiry"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="section bg-shell">
        <div className="container-x">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between" data-reveal="up">
            <div>
              <p className="eyebrow text-forest/70">More to discover</p>
              <h2 className="display display-2 mt-3 text-charcoal">Other island experiences.</h2>
            </div>
            <Link to="/experiences" className="link-line text-forest hover:text-charcoal">
              View all experiences <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/experiences/${item.slug}`}
                className="group flex flex-col border border-charcoal/10 bg-ivory"
                data-reveal="up"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-forest-deep">
                  <img
                    src={img(item.images[0])}
                    alt={imgAlt(item.images[0])}
                    loading="lazy"
                    className="img-cover img-zoom"
                  />
                  <span className="absolute left-4 top-4 bg-ivory/95 px-3 py-1.5 text-[0.58rem] font-medium uppercase tracking-[0.22em] text-forest">
                    {item.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-charcoal/45">
                    {item.duration}
                  </p>
                  <h3 className="display display-3 mt-2 text-charcoal">{item.name}</h3>
                  <p className="mt-2.5 flex-1 text-[0.88rem] font-light leading-relaxed text-charcoal/60">
                    {item.summary}
                  </p>
                  <p className="mt-5 flex items-center justify-between border-t border-charcoal/10 pt-4 text-[0.68rem] font-medium uppercase tracking-[0.18em] text-charcoal/65">
                    From {formatUSD(item.fromPrice)}
                    <ArrowRight
                      size={15}
                      aria-hidden="true"
                      className="text-forest transition-transform duration-500 group-hover:translate-x-1"
                    />
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Stay a little longer"
        title="One day is never quite enough."
        text="Pair an experience with a villa, a table at AUREL and a slow morning after. Begin with your dates and we will help with the rest."
      />
    </>
  )
}
