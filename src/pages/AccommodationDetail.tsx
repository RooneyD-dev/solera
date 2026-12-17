import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { usePageMeta } from '../hooks/usePageMeta'
import { img, imgAlt } from '../data/images'
import { accommodations, getAccommodation } from '../data/accommodations'
import PageHero from '../components/ui/PageHero'
import CtaBand from '../components/sections/CtaBand'
import { formatUSD } from '../utils/format'

export default function AccommodationDetail() {
  const { slug } = useParams()
  const stay = getAccommodation(slug)

  usePageMeta({
    title: stay ? stay.name : 'Villa not found',
    description: stay
      ? `${stay.shortDescription} Part of SOLÉRA, a fictional private island resort in the Maldives.`
      : 'This villa could not be found.',
    image: stay ? `/images/${stay.images[0]}.jpg` : undefined,
    path: stay ? `/accommodation/${stay.slug}` : undefined,
  })

  if (!stay) return <Navigate to="/accommodation" replace />

  const related = accommodations.filter((a) => a.slug !== stay.slug).slice(0, 2)
  const heroImage = stay.images[0]
  const gallery = stay.images.slice(1, 4)

  return (
    <>
      <PageHero
        image={heroImage}
        kicker={`${stay.index} · ${stay.collection} collection`}
        title={stay.name}
        subtitle={stay.tagline}
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Accommodation', to: '/accommodation' },
          { label: stay.name },
        ]}
        meta={[
          { label: 'Guests', value: stay.capacityLabel },
          { label: 'Bedrooms', value: String(stay.bedrooms) },
          { label: 'Interior & deck', value: stay.areaLabel },
          { label: 'From, per night', value: formatUSD(stay.startingPrice) },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <Link to={`/reservations?accommodation=${stay.slug}`} className="btn btn-light">
            Enquire about this villa
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
          <a href="#overview" className="btn btn-ghost-light">
            Explore the villa
          </a>
        </div>
      </PageHero>

      {/* Overview */}
      <section id="overview" className="section scroll-mt-28 bg-ivory">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7" data-reveal="up">
              <p className="eyebrow text-forest/70">The villa</p>
              <h2 className="display display-2 mt-4 text-charcoal">
                {stay.tagline.replace(/\.$/, '')}.
              </h2>
              <div className="mt-6 space-y-5">
                {stay.description.map((para, i) => (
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

              <div className="mt-10 grid gap-6 sm:grid-cols-3">
                {stay.highlights.map((h, i) => (
                  <div key={h.title} className="border-t border-charcoal/15 pt-4">
                    <span className="font-serif text-xl font-light text-forest/50">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-1 font-serif text-xl font-medium leading-tight text-charcoal">{h.title}</h3>
                    <p className="mt-2 text-[0.86rem] font-light leading-relaxed text-charcoal/60">{h.text}</p>
                  </div>
                ))}
              </div>

              <div className="mt-10">
                <h3 className="font-serif text-2xl font-medium text-charcoal">The layout</h3>
                <dl className="mt-4 border-t border-charcoal/12">
                  {stay.layout.map((row) => (
                    <div
                      key={row.label}
                      className="grid gap-1 border-b border-charcoal/12 py-3.5 sm:grid-cols-[150px_1fr] sm:gap-6"
                    >
                      <dt className="text-[0.64rem] font-medium uppercase tracking-[0.22em] text-charcoal/45 sm:pt-1">
                        {row.label}
                      </dt>
                      <dd className="text-[0.93rem] font-light text-charcoal/75">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* At a glance card */}
            <aside className="lg:col-span-5" data-reveal="up">
              <div className="lg:sticky lg:top-32">
                <div className="relative overflow-hidden bg-forest text-ivory">
                  <img
                    src={img(stay.images[1] ?? heroImage)}
                    alt={imgAlt(stay.images[1] ?? heroImage)}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="p-7 md:p-8">
                    <p className="eyebrow text-champagne">At a glance</p>
                    <h3 className="display display-3 mt-3 text-ivory">{stay.name}</h3>
                    <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-ivory/15 pt-6 text-sm">
                      {[
                        ['Collection', stay.collection],
                        ['Location', stay.location],
                        ['View', stay.view],
                        ['Pool', stay.pool],
                        ['Bedrooms', `${stay.bedrooms} · ${stay.capacityLabel}`],
                        ['Area', stay.areaLabel],
                      ].map(([label, value]) => (
                        <div key={label}>
                          <dt className="text-[0.58rem] font-medium uppercase tracking-[0.22em] text-ivory/45">
                            {label}
                          </dt>
                          <dd className="mt-1.5 text-[0.86rem] font-light leading-snug text-ivory/85">{value}</dd>
                        </div>
                      ))}
                    </dl>
                    <div className="mt-7 flex items-end justify-between gap-4 border-t border-ivory/15 pt-6">
                      <div>
                        <p className="text-[0.58rem] font-medium uppercase tracking-[0.22em] text-ivory/45">
                          Nightly rate from
                        </p>
                        <p className="mt-1 font-serif text-3xl font-light leading-none text-ivory">
                          {formatUSD(stay.startingPrice)}
                        </p>
                      </div>
                      <span className="text-[0.65rem] uppercase tracking-[0.2em] text-ivory/45">USD / night</span>
                    </div>
                    <Link
                      to={`/reservations?accommodation=${stay.slug}`}
                      className="btn btn-light mt-6 w-full"
                    >
                      Begin your enquiry
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                    <p className="mt-3 text-center text-[0.68rem] leading-relaxed text-ivory/45">
                      Sample rate for the fictional concept. Enquiries are simulated.
                    </p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-shell py-16 md:py-20">
        <div className="container-x">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between" data-reveal="up">
            <div>
              <p className="eyebrow text-forest/70">Inside &amp; out</p>
              <h2 className="display display-2 mt-3 text-charcoal">A closer look.</h2>
            </div>
            <Link to="/gallery" className="link-line text-forest hover:text-charcoal">
              Full gallery <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-9 grid gap-4 md:grid-cols-12" data-reveal="up">
            <figure className="overflow-hidden bg-forest-deep md:col-span-7">
              <img
                src={img(stay.images[1] ?? heroImage)}
                alt={imgAlt(stay.images[1] ?? heroImage)}
                loading="lazy"
                className="img-zoom aspect-[4/3] h-full w-full object-cover"
              />
            </figure>
            <div className="grid gap-4 md:col-span-5">
              {gallery.map((key) => (
                <figure key={key} className="overflow-hidden bg-forest-deep">
                  <img
                    src={img(key)}
                    alt={imgAlt(key)}
                    loading="lazy"
                    className="img-zoom aspect-[16/10] w-full object-cover"
                  />
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="section bg-ivory">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4" data-reveal="up">
              <p className="eyebrow text-forest/70">Included with your stay</p>
              <h2 className="display display-2 mt-4 text-charcoal">
                Thoughtful
                <br />
                by nature.
              </h2>
              <p className="mt-5 text-[0.95rem] font-light leading-[1.9] text-charcoal/65">
                Every detail has been considered so that nothing interrupts the simple pleasure of being here.
              </p>
            </div>
            <ul className="grid gap-x-8 gap-y-0 sm:grid-cols-2 lg:col-span-7 lg:col-start-6" data-reveal="up">
              {stay.amenities.map((a) => (
                <li key={a} className="flex items-center gap-3.5 border-b border-charcoal/12 py-4">
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forest/10 text-forest">
                    <Check size={13} aria-hidden="true" />
                  </span>
                  <span className="text-[0.93rem] font-light text-charcoal/80">{a}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="section bg-shell">
        <div className="container-x">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between" data-reveal="up">
            <div>
              <p className="eyebrow text-forest/70">You may also consider</p>
              <h2 className="display display-2 mt-3 text-charcoal">Other stays on the island.</h2>
            </div>
            <Link to="/accommodation" className="link-line text-forest hover:text-charcoal">
              <ArrowLeft size={14} aria-hidden="true" /> All villas &amp; residences
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/accommodation/${item.slug}`}
                className="group grid overflow-hidden border border-charcoal/10 bg-ivory sm:grid-cols-2"
                data-reveal="up"
              >
                <div className="relative aspect-[4/3] overflow-hidden sm:aspect-auto sm:min-h-[230px]">
                  <img
                    src={img(item.images[0])}
                    alt={imgAlt(item.images[0])}
                    loading="lazy"
                    className="img-cover img-zoom"
                  />
                </div>
                <div className="flex flex-col justify-between p-6 md:p-7">
                  <div>
                    <p className="eyebrow text-forest/60">
                      {item.index} · {item.collection}
                    </p>
                    <h3 className="display display-3 mt-3 text-charcoal">{item.name}</h3>
                    <p className="mt-2.5 text-[0.88rem] font-light leading-relaxed text-charcoal/60">
                      {item.tagline}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-charcoal/10 pt-4 text-[0.68rem] font-medium uppercase tracking-[0.18em] text-charcoal/65">
                    From {formatUSD(item.startingPrice)} / night
                    <ArrowRight
                      size={15}
                      aria-hidden="true"
                      className="text-forest transition-transform duration-500 group-hover:translate-x-1"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Reserve your escape"
        title={`Shall we prepare ${stay.name}?`}
        text="Share your preferred dates and we will show you how a stay in this villa might look, with a sample estimate and suggested experiences."
        primaryLabel="Enquire about this villa"
        primaryTo={`/reservations?accommodation=${stay.slug}`}
      />
    </>
  )
}
