import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { usePageMeta } from '../hooks/usePageMeta'
import { img, imgAlt } from '../data/images'
import { getArticle, journalArticles } from '../data/journal'
import PageHero from '../components/ui/PageHero'
import CtaBand from '../components/sections/CtaBand'
import { formatLongDate } from '../utils/format'

export default function JournalDetail() {
  const { slug } = useParams()
  const article = getArticle(slug)

  usePageMeta({
    title: article ? article.title : 'Essay not found',
    description: article
      ? `${article.excerpt} An essay from the SOLÉRA Journal, a fictional private island resort concept.`
      : 'This journal essay could not be found.',
    image: article ? `/images/${article.image}.jpg` : undefined,
    path: article ? `/journal/${article.slug}` : undefined,
  })

  if (!article) return <Navigate to="/journal" replace />

  const related = journalArticles.filter((a) => a.slug !== article.slug).slice(0, 2)

  return (
    <>
      <PageHero
        image={article.image}
        kicker={`The Journal · ${article.category}`}
        title={article.title}
        subtitle={article.standfirst}
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Journal', to: '/journal' },
          { label: article.title },
        ]}
        meta={[
          { label: 'Published', value: formatLongDate(article.date) },
          { label: 'Reading time', value: article.readTime },
          { label: 'Section', value: article.category },
          { label: 'Journal', value: 'SOLÉRA Island Notes' },
        ]}
      />

      {/* Article */}
      <article className="section bg-ivory">
        <div className="container-x">
          <div className="mx-auto max-w-[760px]">
            <p className="lead text-charcoal/75" data-reveal="up">
              {article.standfirst}
            </p>

            <div className="mt-9 border-t border-charcoal/12 pt-9" data-reveal="up">
              {article.body.map((block, i) => {
                if (block.type === 'h2') {
                  return (
                    <h2 key={i} className="display display-2 mt-12 text-charcoal first:mt-0">
                      {block.text}
                    </h2>
                  )
                }
                if (block.type === 'quote') {
                  return (
                    <blockquote key={i} className="my-10 border-l-2 border-champagne pl-6 md:pl-8">
                      <p className="font-serif text-[1.7rem] font-light italic leading-[1.3] text-forest md:text-[2.15rem]">
                        “{block.text}”
                      </p>
                    </blockquote>
                  )
                }
                return (
                  <p
                    key={i}
                    className={[
                      'mt-5 text-[1.02rem] font-light leading-[2] text-charcoal/80 first:mt-0',
                    ].join(' ')}
                  >
                    {block.text}
                  </p>
                )
              })}
            </div>

            <div className="mt-12 flex flex-col gap-4 border-t border-charcoal/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-lg text-[0.76rem] font-light italic leading-relaxed text-charcoal/50">
                This essay is fictional editorial created for the SOLÉRA concept. Any resemblance to a real resort is
                coincidental.
              </p>
              <Link to="/journal" className="btn btn-outline shrink-0 !min-h-[44px] !px-5 !py-2.5">
                <ArrowLeft size={14} aria-hidden="true" /> All essays
              </Link>
            </div>
          </div>
        </div>
      </article>

      {/* Related */}
      <section className="section bg-shell !pt-16 md:!pt-20">
        <div className="container-x">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between" data-reveal="up">
            <div>
              <p className="eyebrow text-forest/70">Keep reading</p>
              <h2 className="display display-2 mt-3 text-charcoal">More from the Journal.</h2>
            </div>
            <Link to="/journal" className="link-line text-forest hover:text-charcoal">
              View all essays <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-10">
            {related.map((item) => (
              <article key={item.slug} data-reveal="up">
                <Link to={`/journal/${item.slug}`} className="group block">
                  <div className="overflow-hidden bg-forest-deep">
                    <img
                      src={img(item.image)}
                      alt={imgAlt(item.image)}
                      loading="lazy"
                      className="img-cover img-zoom aspect-[16/10]"
                    />
                  </div>
                  <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.62rem] font-medium uppercase tracking-[0.22em] text-forest/65">
                    <span>{item.category}</span>
                    <span className="h-px w-5 bg-charcoal/20" aria-hidden="true" />
                    <span className="text-charcoal/45">{item.readTime}</span>
                  </div>
                  <h3 className="display display-3 mt-3 text-charcoal transition-colors group-hover:text-forest">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[0.92rem] font-light leading-[1.85] text-charcoal/65">{item.excerpt}</p>
                  <span className="link-line mt-4 text-forest group-hover:text-charcoal">
                    Read essay <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
