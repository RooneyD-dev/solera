import { Link } from 'react-router-dom'
import { ArrowRight, Compass, Sparkles, TreePalm, Waves } from 'lucide-react'
import { usePageMeta } from '../hooks/usePageMeta'
import { img, imgAlt } from '../data/images'
import PageHero from '../components/ui/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import CtaBand from '../components/sections/CtaBand'

const pillars = [
  {
    icon: TreePalm,
    n: '01',
    title: 'Nature first',
    text: 'The island’s palms, gardens and shoreline set the plan. Buildings sit lightly among them, and the lagoon is treated as the most valuable address on the island.',
  },
  {
    icon: Compass,
    n: '02',
    title: 'Barefoot architecture',
    text: 'Raised timber decks, deep eaves, hand-trowelled plaster and open pavilions let the trade winds do the work. Interiors are calm, tactile and never over-dressed.',
  },
  {
    icon: Waves,
    n: '03',
    title: 'Privacy by design',
    text: 'Each villa has its own pool, terrace and entrance. On an island this size, it is possible to spend a whole day and see no one you have not chosen to see.',
  },
  {
    icon: Sparkles,
    n: '04',
    title: 'Quietly attentive',
    text: 'A dedicated island host, a small team who remember how you take your coffee, and a service style that is warm, intuitive and never intrusive.',
  },
]

const collage = [
  { key: 'island-overview', cls: 'md:col-span-7 aspect-[4/3]' },
  { key: 'dining-aurel-2', cls: 'md:col-span-5 aspect-[4/3] md:aspect-auto' },
  { key: 'wellness-yoga-2', cls: 'md:col-span-5 aspect-[4/3]' },
  { key: 'villa-overwater-1', cls: 'md:col-span-7 aspect-[4/3]' },
]

const rhythm = [
  { time: 'First light', title: 'A swim before the island wakes', text: 'Slip into the lagoon from your deck, or meet the sunrise on the eastern beach with a slow stretch and a flask of ginger tea.' },
  { time: 'Morning', title: 'Breakfast wherever you please', text: 'At THE PALM under the coconut grove, on your own terrace, or packed for a morning on the yacht.' },
  { time: 'Midday', title: 'The reef, a book, a long lunch', text: 'Snorkel the house reef while the light is high, then retreat to shade with something cold and a table that is yours for as long as you like.' },
  { time: 'Golden hour', title: 'The island turns gold', text: 'A dhoni drifts beyond the lagoon, the spa doors open to the sea breeze, and the western sandbar becomes the finest seat in the house.' },
  { time: 'After dark', title: 'Dinner beneath the stars', text: 'A tasting menu at AUREL, wood-fired fish at TIDE, or a private table lit by lanterns on your own deck.' },
]

export default function Resort() {
  usePageMeta({
    title: 'Our Resort',
    description:
      'Discover SOLÉRA, a fictional private island resort in the Maldives: an island given over to five villas and residences, four restaurants, a lagoon spa and quiet, intuitive service.',
    image: '/images/hero-resort.jpg',
    path: '/resort',
  })

  return (
    <>
      <PageHero
        image="hero-resort"
        kicker="Our Resort"
        title={
          <>
            A private island,
            <br />
            in every sense.
          </>
        }
        subtitle="SOLÉRA is a small coral island in the Maldives, given over entirely to its guests — a place where the day belongs to you and the island team quietly makes sure it unfolds beautifully."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Resort' }]}
      />

      {/* Intro */}
      <section className="section bg-ivory">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5" data-reveal="up">
              <p className="eyebrow text-forest/70">The idea</p>
              <h2 className="display display-1 mt-5 text-charcoal">
                Less a hotel
                <br />
                than a world
                <br />
                of your own.
              </h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 lg:pt-8" data-reveal="up">
              <p className="lead text-charcoal/75">
                There are no corridors to walk through, no lobby to pass and no schedules pinned to a wall. SOLÉRA is
                a collection of private villas and shared places arranged around a lagoon, with the sea always in
                view.
              </p>
              <p className="mt-5 text-[0.95rem] font-light leading-[1.9] text-charcoal/65">
                The idea is simple: take an extraordinary island, build gently and sparingly, and then get out of the
                way. Fill the days with whatever draws you — the reef, the spa, a kitchen that changes its mind with
                the tide — or with nothing at all. Both are equally well done here.
              </p>
              <p className="mt-5 text-[0.95rem] font-light leading-[1.9] text-charcoal/65">
                What makes it feel different is not what is here, but what is not: no crowds, no queues, no noise. Just
                a small island, a handful of guests and a team who seem to know what you need before you ask.
              </p>
              <div className="mt-8 border-l-2 border-champagne pl-5 font-serif text-xl italic leading-snug text-forest">
                “A world apart. Entirely yours.”
                <span className="mt-2 block text-[0.62rem] font-sans font-medium uppercase not-italic tracking-[0.24em] text-charcoal/45">
                  The SOLÉRA idea
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="section bg-shell">
        <div className="container-x">
          <SectionHeading
            eyebrow="What guides us"
            title="Four quiet principles."
            intro="Nothing at SOLÉRA is invented for effect. Every choice on the island returns to a small set of beliefs about how a stay should feel."
          />
          <div className="mt-12 grid gap-px overflow-hidden border border-charcoal/10 bg-charcoal/10 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p) => (
              <article key={p.n} className="flex flex-col bg-ivory p-7 md:p-8" data-reveal="up">
                <div className="flex items-center justify-between">
                  <p.icon size={24} strokeWidth={1.4} aria-hidden="true" className="text-forest" />
                  <span className="font-serif text-2xl font-light text-charcoal/30">{p.n}</span>
                </div>
                <h3 className="display display-3 mt-8 text-charcoal">{p.title}</h3>
                <p className="mt-3 text-[0.9rem] font-light leading-[1.85] text-charcoal/65">{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Island collage */}
      <section className="section bg-ivory">
        <div className="container-x">
          <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="The island"
              title="A small world, composed with care."
              intro="Pale timber, coral stone, woven pandanus and dappled shade. The island’s spaces are designed to recede, so the sea and sky remain the main event."
            />
            <Link to="/gallery" className="link-line shrink-0 text-forest hover:text-charcoal" data-reveal="up">
              View the gallery
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-12" data-reveal="up">
            {collage.map((c) => (
              <figure key={c.key} className={['overflow-hidden bg-forest-deep', c.cls].join(' ')}>
                <img
                  src={img(c.key)}
                  alt={imgAlt(c.key)}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1.6s] [transition-timing-function:var(--ease-silk)] hover:scale-[1.03]"
                />
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* A day on the island */}
      <section className="section relative overflow-hidden bg-forest-deep text-ivory">
        <div className="container-x relative">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-32" data-reveal="up">
                <p className="eyebrow text-champagne">The rhythm</p>
                <h2 className="display display-1 mt-5 text-ivory">
                  A day,
                  <br />
                  loosely held.
                </h2>
                <p className="lead mt-6 text-ivory/70">
                  Nothing below is compulsory. Think of it as a gentle shape for the day — the rest is yours to
                  write.
                </p>
                <div className="mt-9 overflow-hidden border border-ivory/12">
                  <img
                    src={img('journal-slow-living')}
                    alt={imgAlt('journal-slow-living')}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link to="/experiences" className="btn btn-light">
                    Explore experiences
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                  <Link to="/accommodation" className="btn btn-ghost-light">
                    View villas
                  </Link>
                </div>
              </div>
            </div>

            <ol className="lg:col-span-7 lg:col-start-6">
              {rhythm.map((r, i) => (
                <li
                  key={r.time}
                  className="grid gap-3 border-t border-ivory/12 py-7 sm:grid-cols-[130px_1fr] sm:gap-7 md:py-8"
                  data-reveal="up"
                >
                  <div>
                    <span className="block font-serif text-2xl font-light text-champagne">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="mt-1 block text-[0.64rem] font-medium uppercase tracking-[0.24em] text-ivory/50">
                      {r.time}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-serif text-[1.65rem] font-medium leading-tight text-ivory md:text-[1.95rem]">
                      {r.title}
                    </h3>
                    <p className="mt-2.5 max-w-xl text-[0.94rem] font-light leading-[1.85] text-ivory/65">{r.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Concept disclosure */}
      <section className="bg-shell py-12">
        <div className="container-x">
          <div className="flex flex-col gap-5 border border-charcoal/10 bg-ivory p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
            <div className="max-w-3xl">
              <p className="eyebrow text-forest/70">A note on this concept</p>
              <p className="mt-2 text-[0.9rem] font-light leading-relaxed text-charcoal/65">
                SOLÉRA is a fictional resort created to demonstrate a luxury hospitality experience. The island,
                villas, restaurants and team described here are imagined; enquiry forms are demonstrations and no
                real bookings are accepted.
              </p>
            </div>
            <Link to="/contact" className="btn btn-outline shrink-0">
              Contact the concept team
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
