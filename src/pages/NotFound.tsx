import { Link } from 'react-router-dom'
import { ArrowRight, Compass } from 'lucide-react'
import { usePageMeta } from '../hooks/usePageMeta'
import PageHero from '../components/ui/PageHero'

const suggestions = [
  { label: 'Return to the island', to: '/', note: 'Home' },
  { label: 'Villas & residences', to: '/accommodation', note: 'Stay' },
  { label: 'Experiences', to: '/experiences', note: 'Discover' },
  { label: 'Begin an enquiry', to: '/reservations', note: 'Plan' },
]

export default function NotFound() {
  usePageMeta({
    title: 'Page not found',
    description: 'The page you were looking for has drifted off the map. Return to SOLÉRA, a fictional private island resort concept.',
    image: '/images/hero-gallery.jpg',
    path: '/404',
  })

  return (
    <>
      <PageHero
        image="hero-gallery"
        kicker="404 · Off the map"
        title={
          <>
            A path less
            <br />
            charted.
          </>
        }
        subtitle="The page you are looking for has drifted off the map. Let us guide you back to shore."
        size="tall"
      >
        <Link to="/" className="btn btn-light">
          Return to SOLÉRA
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </PageHero>

      <section className="section bg-ivory">
        <div className="container-x">
          <div className="flex items-center gap-3" data-reveal="up">
            <Compass size={19} aria-hidden="true" className="text-forest" />
            <p className="eyebrow text-forest/70">Perhaps you were looking for</p>
          </div>
          <div className="mt-7 grid gap-px overflow-hidden border border-charcoal/10 bg-charcoal/10 sm:grid-cols-2 lg:grid-cols-4" data-reveal="up">
            {suggestions.map((s) => (
              <Link
                key={s.to}
                to={s.to}
                className="group flex min-h-[150px] flex-col justify-between bg-ivory p-6 transition-colors hover:bg-white md:p-7"
              >
                <span className="text-[0.6rem] font-medium uppercase tracking-[0.24em] text-charcoal/40">{s.note}</span>
                <span className="flex items-end justify-between gap-4">
                  <span className="font-serif text-[1.6rem] font-medium leading-tight text-charcoal">{s.label}</span>
                  <ArrowRight
                    size={17}
                    aria-hidden="true"
                    className="shrink-0 text-forest transition-transform duration-500 group-hover:translate-x-1"
                  />
                </span>
              </Link>
            ))}
          </div>
          <p className="mt-8 text-[0.8rem] font-light leading-relaxed text-charcoal/55">
            If you followed a link within this concept site and arrived here, the page may have moved or not yet been
            charted. SOLÉRA is a fictional private island resort demonstration.
          </p>
        </div>
      </section>
    </>
  )
}
