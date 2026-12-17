import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BedDouble, Maximize2, Users } from 'lucide-react'
import { usePageMeta } from '../hooks/usePageMeta'
import { img, imgAlt } from '../data/images'
import { accommodationCollections, accommodations } from '../data/accommodations'
import PageHero from '../components/ui/PageHero'
import CtaBand from '../components/sections/CtaBand'
import { formatUSD } from '../utils/format'

type Collection = (typeof accommodationCollections)[number]

export default function Accommodation() {
  usePageMeta({
    title: 'Villas & Residences',
    description:
      'Explore the five villas and residences of SOLÉRA, a fictional private island resort in the Maldives — overwater sanctuaries, beachfront villas and private residences, each with its own pool.',
    image: '/images/hero-accommodation.jpg',
    path: '/accommodation',
  })

  const [collection, setCollection] = useState<Collection>('All')
  const filtered =
    collection === 'All' ? accommodations : accommodations.filter((a) => a.collection === collection)

  return (
    <>
      <PageHero
        image="hero-accommodation"
        kicker="Stay"
        title={
          <>
            Five ways to wake
            <br />
            on the lagoon.
          </>
        }
        subtitle="Each villa and residence at SOLÉRA is a private world of its own — with a pool, a terrace and a view chosen for the light. Nothing is shared unless you wish it to be."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Accommodation' }]}
      />

      {/* Filter bar */}
      <section className="border-b border-charcoal/10 bg-ivory">
        <div className="container-x flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between md:py-10">
          <div>
            <p className="eyebrow text-forest/70">The collection</p>
            <p className="mt-2 text-[0.9rem] font-light text-charcoal/60">
              Rates shown are illustrative nightly rates from, in US dollars, for the fictional concept.
            </p>
          </div>
          <div role="group" aria-label="Filter accommodation by collection" className="flex flex-wrap gap-2">
            {accommodationCollections.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={collection === c}
                onClick={() => setCollection(c)}
                className={[
                  'min-h-[44px] border px-5 text-[0.68rem] font-medium uppercase tracking-[0.2em] transition-colors duration-300',
                  collection === c
                    ? 'border-forest bg-forest text-ivory'
                    : 'border-charcoal/20 bg-transparent text-charcoal/70 hover:border-charcoal hover:text-charcoal',
                ].join(' ')}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Listing */}
      <section className="section bg-ivory">
        <div className="container-x">
          <p className="sr-only" role="status" aria-live="polite">
            Showing {filtered.length} {filtered.length === 1 ? 'property' : 'properties'}
            {collection !== 'All' ? ` in the ${collection} collection` : ''}.
          </p>

          <div className="flex flex-col gap-20 md:gap-28">
            {filtered.map((stay, i) => {
              const reverse = i % 2 === 1
              return (
                <article
                  key={stay.slug}
                  className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14"
                  data-reveal="up"
                >
                  <div className={['lg:col-span-7', reverse ? 'lg:order-2' : ''].join(' ')}>
                    <Link
                      to={`/accommodation/${stay.slug}`}
                      className="group relative block overflow-hidden bg-forest-deep"
                      aria-label={`View ${stay.name}`}
                    >
                      <div className="relative aspect-[4/3] overflow-hidden md:aspect-[16/10]">
                        <img
                          src={img(stay.images[0])}
                          alt={imgAlt(stay.images[0])}
                          loading="lazy"
                          className="img-cover img-zoom"
                        />
                        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(18,21,19,0.55)_100%)]" />
                        <span className="absolute left-5 top-5 bg-ivory/95 px-3 py-1.5 text-[0.6rem] font-medium uppercase tracking-[0.22em] text-forest">
                          {stay.collection}
                        </span>
                        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-ivory md:p-7">
                          <p className="font-serif text-2xl italic md:text-[1.7rem]">{stay.tagline}</p>
                          <span className="hidden shrink-0 items-center gap-2 text-[0.64rem] font-medium uppercase tracking-[0.22em] sm:inline-flex">
                            View villa <ArrowRight size={14} aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </div>

                  <div className={['lg:col-span-5', reverse ? 'lg:order-1' : ''].join(' ')}>
                    <div className="flex items-center gap-4">
                      <span className="font-serif text-3xl font-light text-charcoal/35">{stay.index}</span>
                      <span className="h-px w-8 bg-charcoal/20" aria-hidden="true" />
                      <span className="eyebrow text-forest/65">{stay.collection} collection</span>
                    </div>
                    <h2 className="display display-2 mt-4 text-charcoal">
                      <Link to={`/accommodation/${stay.slug}`} className="transition-colors hover:text-forest">
                        {stay.name}
                      </Link>
                    </h2>
                    <p className="mt-4 text-[0.96rem] font-light leading-[1.9] text-charcoal/70">
                      {stay.shortDescription}
                    </p>

                    <dl className="mt-6 grid grid-cols-3 gap-4 border-y border-charcoal/12 py-4">
                      <div>
                        <dt className="flex items-center gap-1.5 text-[0.6rem] font-medium uppercase tracking-[0.2em] text-charcoal/45">
                          <Users size={12} aria-hidden="true" /> Guests
                        </dt>
                        <dd className="mt-1.5 text-sm text-charcoal/80">Up to {stay.capacity}</dd>
                      </div>
                      <div>
                        <dt className="flex items-center gap-1.5 text-[0.6rem] font-medium uppercase tracking-[0.2em] text-charcoal/45">
                          <BedDouble size={12} aria-hidden="true" /> Bedrooms
                        </dt>
                        <dd className="mt-1.5 text-sm text-charcoal/80">{stay.bedrooms}</dd>
                      </div>
                      <div>
                        <dt className="flex items-center gap-1.5 text-[0.6rem] font-medium uppercase tracking-[0.2em] text-charcoal/45">
                          <Maximize2 size={12} aria-hidden="true" /> Area
                        </dt>
                        <dd className="mt-1.5 text-sm text-charcoal/80">{stay.areaLabel}</dd>
                      </div>
                    </dl>

                    <div className="mt-6 flex flex-wrap items-end justify-between gap-5">
                      <div>
                        <p className="text-[0.6rem] font-medium uppercase tracking-[0.22em] text-charcoal/45">
                          From, per night
                        </p>
                        <p className="mt-1 font-serif text-3xl font-medium leading-none text-forest">
                          {formatUSD(stay.startingPrice)}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-3">
                        <Link to={`/accommodation/${stay.slug}`} className="btn btn-primary">
                          Explore
                          <ArrowRight size={14} aria-hidden="true" />
                        </Link>
                        <Link
                          to={`/reservations?accommodation=${stay.slug}`}
                          className="btn btn-outline"
                          aria-label={`Enquire about ${stay.name}`}
                        >
                          Enquire
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>

          {filtered.length === 0 && (
            <div className="border border-charcoal/10 bg-shell p-10 text-center">
              <p className="font-serif text-2xl text-charcoal">No villas match this collection.</p>
              <button type="button" className="btn btn-outline mt-5" onClick={() => setCollection('All')}>
                Show all villas
              </button>
            </div>
          )}

          <div className="mt-16 border border-charcoal/10 bg-shell/60 p-6 text-[0.8rem] leading-relaxed text-charcoal/60 md:p-8">
            <p className="font-medium uppercase tracking-[0.2em] text-charcoal/70">About the experience</p>
            <p className="mt-2 max-w-4xl">
              All stays include daily breakfast, a dedicated island host, bicycles, non-motorised water sports and
              access to the spa’s movement spaces. SOLÉRA is a fictional concept property: prices, availability and
              inclusions are illustrative and no real reservations are accepted.
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        title="Your villa is waiting."
        text="Tell us which residence has caught your eye and the dates you have in mind. We will show you how a stay might take shape."
      />
    </>
  )
}
