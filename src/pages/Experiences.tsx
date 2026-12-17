import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Clock, Users } from 'lucide-react'
import { usePageMeta } from '../hooks/usePageMeta'
import { img } from '../data/images'
import { experienceCategories, experiences } from '../data/experiences'
import PageHero from '../components/ui/PageHero'
import CtaBand from '../components/sections/CtaBand'
import { formatUSD } from '../utils/format'

type Category = (typeof experienceCategories)[number]

export default function Experiences() {
  usePageMeta({
    title: 'Experiences',
    description:
      'Curated experiences at SOLÉRA, a fictional private island resort in the Maldives: private yacht charters, sunset dhoni cruises, snorkelling and scuba, island walks, water sports, celebrations and cultural visits.',
    image: '/images/hero-experiences.jpg',
    path: '/experiences',
  })

  const [category, setCategory] = useState<Category>('All')
  const filtered = category === 'All' ? experiences : experiences.filter((e) => e.category === category)

  return (
    <>
      <PageHero
        image="hero-experiences"
        kicker="Experiences"
        title={
          <>
            Days shaped by
            <br />
            water and light.
          </>
        }
        subtitle="A private yacht at anchor beside a sandbank. The reef before the day warms. A dhoni drifting toward sunset. Every SOLÉRA experience is personal, guided and paced to your own rhythm."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Experiences' }]}
      />

      <section className="border-b border-charcoal/10 bg-ivory">
        <div className="container-x flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between md:py-10">
          <div>
            <p className="eyebrow text-forest/70">Choose your pace</p>
            <p className="mt-2 max-w-lg text-[0.9rem] font-light leading-relaxed text-charcoal/60">
              From a quiet hour on the lagoon to a full day at sea. Prices are illustrative, in US dollars, for the
              fictional concept.
            </p>
          </div>
          <div role="group" aria-label="Filter experiences by category" className="flex flex-wrap gap-2">
            {experienceCategories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
                className={[
                  'min-h-[44px] border px-4 text-[0.66rem] font-medium uppercase tracking-[0.2em] transition-colors duration-300 md:px-5',
                  category === c
                    ? 'border-forest bg-forest text-ivory'
                    : 'border-charcoal/20 text-charcoal/70 hover:border-charcoal hover:text-charcoal',
                ].join(' ')}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-ivory">
        <div className="container-x">
          <p className="mb-8 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-charcoal/45" role="status" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? 'experience' : 'experiences'}
            {category !== 'All' ? ` · ${category}` : ''}
          </p>

          <div className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-7 lg:gap-y-16">
            {filtered.map((exp) => (
              <article key={exp.slug} className="group flex flex-col" data-reveal="up">
                <Link
                  to={`/experiences/${exp.slug}`}
                  className="relative block overflow-hidden bg-forest-deep"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={img(exp.images[0])}
                      alt=""
                      loading="lazy"
                      className="img-cover img-zoom"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,21,19,0.25)_0%,transparent_35%,rgba(18,21,19,0.55)_100%)]" />
                    <span className="absolute left-4 top-4 bg-ivory/95 px-3 py-1.5 text-[0.58rem] font-medium uppercase tracking-[0.22em] text-forest">
                      {exp.category}
                    </span>
                    <span className="absolute bottom-4 left-4 font-serif text-2xl font-light text-ivory/90">
                      {exp.index}
                    </span>
                    <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 text-[0.62rem] font-medium uppercase tracking-[0.22em] text-ivory">
                      From {formatUSD(exp.fromPrice)}
                    </span>
                  </div>
                </Link>

                <div className="flex flex-1 flex-col pt-5">
                  <h2 className="display display-3 text-charcoal">
                    <Link to={`/experiences/${exp.slug}`} className="transition-colors hover:text-forest">
                      {exp.name}
                    </Link>
                  </h2>
                  <p className="mt-3 text-[0.92rem] font-light leading-[1.85] text-charcoal/65">{exp.summary}</p>

                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.66rem] font-medium uppercase tracking-[0.18em] text-charcoal/50">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock size={13} aria-hidden="true" className="text-forest" />
                      {exp.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users size={13} aria-hidden="true" className="text-forest" />
                      {exp.groupLabel}
                    </span>
                  </div>

                  <div className="mt-5 border-t border-charcoal/12 pt-4">
                    <Link
                      to={`/experiences/${exp.slug}`}
                      className="link-line text-forest hover:text-charcoal"
                      aria-label={`Discover ${exp.name}`}
                    >
                      Discover the experience
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 border border-charcoal/10 bg-shell/70 p-6 text-[0.82rem] leading-relaxed text-charcoal/60 md:p-8">
            <p className="font-medium uppercase tracking-[0.2em] text-charcoal/70">A note on experiences</p>
            <p className="mt-2 max-w-4xl">
              Experiences are arranged around weather, tides and your wishes, and can be booked privately or shared
              with other guests. All activities take place on and around the fictional SOLÉRA island; prices and
              details are illustrative and enquiry forms are demonstrations only.
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Tailored days"
        title="Tell us what a perfect day looks like."
        text="A sunrise swim and nothing else? A full day at sea ending with dinner on a sandbank? Our island team will help you shape it."
        primaryLabel="Begin planning"
        primaryTo="/contact"
      />
    </>
  )
}
