import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { usePageMeta } from '../hooks/usePageMeta'
import { img, imgAlt } from '../data/images'
import { journalArticles } from '../data/journal'
import PageHero from '../components/ui/PageHero'
import CtaBand from '../components/sections/CtaBand'
import { formatLongDate } from '../utils/format'

const categories = ['All', ...Array.from(new Set(journalArticles.map((a) => a.category)))] as const
type Category = (typeof categories)[number]

export default function Journal() {
  usePageMeta({
    title: 'The Journal',
    description:
      'The SOLÉRA Journal: essays and observations on slow island living, barefoot architecture, coral reefs, rest and the rhythms of the Maldives — written for a fictional private island resort concept.',
    image: '/images/hero-journal.jpg',
    path: '/journal',
  })

  const [category, setCategory] = useState<Category>('All')
  const filtered = category === 'All' ? journalArticles : journalArticles.filter((a) => a.category === category)
  const featured = filtered[0]
  const rest = filtered.slice(1)

  return (
    <>
      <PageHero
        image="hero-journal"
        kicker="The Journal"
        title={
          <>
            Notes from
            <br />
            a slower world.
          </>
        }
        subtitle="Essays and observations on island living, barefoot architecture, reef life and the art of doing very little — written in the spirit of SOLÉRA."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Journal' }]}
      />

      <section className="border-b border-charcoal/10 bg-ivory">
        <div className="container-x flex flex-col gap-5 py-7 md:flex-row md:items-center md:justify-between md:py-8">
          <div role="group" aria-label="Filter journal by category" className="flex flex-wrap gap-2">
            {categories.map((c) => (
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
          <p className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-charcoal/45" role="status" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? 'essay' : 'essays'}
          </p>
        </div>
      </section>

      <section className="section bg-ivory">
        <div className="container-x">
          {featured && (
            <article data-reveal="up">
              <Link
                to={`/journal/${featured.slug}`}
                className="group grid overflow-hidden border border-charcoal/10 bg-white lg:grid-cols-12"
              >
                <div className="relative overflow-hidden bg-forest-deep lg:col-span-7">
                  <img
                    src={img(featured.image)}
                    alt={imgAlt(featured.image)}
                    className="img-cover img-zoom aspect-[16/10] lg:aspect-auto lg:min-h-[480px]"
                  />
                  <span className="absolute left-5 top-5 bg-ivory/95 px-3 py-1.5 text-[0.58rem] font-medium uppercase tracking-[0.22em] text-forest">
                    Featured essay
                  </span>
                </div>
                <div className="flex flex-col justify-center p-7 md:p-10 lg:col-span-5 lg:p-12">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.62rem] font-medium uppercase tracking-[0.22em] text-forest/65">
                    <span>{featured.category}</span>
                    <span className="h-px w-5 bg-charcoal/20" aria-hidden="true" />
                    <span className="text-charcoal/45">{featured.readTime}</span>
                  </div>
                  <h2 className="display display-2 mt-4 text-charcoal transition-colors group-hover:text-forest">
                    {featured.title}
                  </h2>
                  <p className="mt-4 text-[0.96rem] font-light leading-[1.9] text-charcoal/65">
                    {featured.excerpt}
                  </p>
                  <div className="mt-7 flex items-center justify-between border-t border-charcoal/10 pt-5">
                    <time dateTime={featured.date} className="text-[0.66rem] font-medium uppercase tracking-[0.2em] text-charcoal/45">
                      {formatLongDate(featured.date)}
                    </time>
                    <span className="inline-flex items-center gap-2 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-forest">
                      Read essay
                      <ArrowRight
                        size={14}
                        aria-hidden="true"
                        className="transition-transform duration-500 group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            </article>
          )}

          {rest.length > 0 && (
            <div className="mt-12 grid gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((article) => (
                <article key={article.slug} className="group flex flex-col" data-reveal="up">
                  <Link
                    to={`/journal/${article.slug}`}
                    className="relative block overflow-hidden bg-forest-deep"
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <img
                      src={img(article.image)}
                      alt=""
                      loading="lazy"
                      className="img-cover img-zoom aspect-[16/10]"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col pt-5">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.62rem] font-medium uppercase tracking-[0.22em] text-forest/65">
                      <span>{article.category}</span>
                      <span className="h-px w-5 bg-charcoal/20" aria-hidden="true" />
                      <span className="text-charcoal/45">{article.readTime}</span>
                    </div>
                    <h2 className="display display-3 mt-3 text-charcoal">
                      <Link to={`/journal/${article.slug}`} className="transition-colors hover:text-forest">
                        {article.title}
                      </Link>
                    </h2>
                    <p className="mt-3 flex-1 text-[0.92rem] font-light leading-[1.85] text-charcoal/65">
                      {article.excerpt}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t border-charcoal/12 pt-4">
                      <time dateTime={article.date} className="text-[0.64rem] font-medium uppercase tracking-[0.2em] text-charcoal/45">
                        {formatLongDate(article.date)}
                      </time>
                      <Link
                        to={`/journal/${article.slug}`}
                        className="inline-flex items-center gap-1.5 text-[0.66rem] font-medium uppercase tracking-[0.2em] text-forest"
                        aria-label={`Read ${article.title}`}
                      >
                        Read
                        <ArrowRight
                          size={13}
                          aria-hidden="true"
                          className="transition-transform duration-500 group-hover:translate-x-1"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          <p className="mt-14 border-t border-charcoal/12 pt-6 text-[0.78rem] font-light italic leading-relaxed text-charcoal/50">
            The SOLÉRA Journal is fictional editorial written for this design concept. Destinations and practices
            described are inspired by the real Maldives, while SOLÉRA itself is imagined.
          </p>
        </div>
      </section>

      <CtaBand
        eyebrow="Stay a while"
        title="Read less. Feel more."
        text="The best way to understand the island is to spend a few unhurried days on it. When you are ready, we would love to help you imagine your stay."
      />
    </>
  )
}
