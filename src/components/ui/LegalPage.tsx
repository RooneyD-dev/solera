import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import PageHero from './PageHero'

export type LegalSection = {
  title: string
  body: ReactNode[]
}

type LegalPageProps = {
  kicker: string
  title: string
  subtitle: string
  updated: string
  image: string
  sections: LegalSection[]
}

export default function LegalPage({ kicker, title, subtitle, updated, image, sections }: LegalPageProps) {
  return (
    <>
      <PageHero
        image={image}
        kicker={kicker}
        title={title}
        subtitle={subtitle}
        crumbs={[{ label: 'Home', to: '/' }, { label: title }]}
        size="compact"
      />

      <section className="section bg-ivory">
        <div className="container-x">
          <div className="mx-auto max-w-[820px]">
            <div className="flex flex-col gap-3 border-b border-charcoal/12 pb-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[0.66rem] font-medium uppercase tracking-[0.22em] text-charcoal/45">
                Last updated · {updated}
              </p>
              <p className="inline-flex items-center gap-2 text-[0.66rem] font-medium uppercase tracking-[0.22em] text-forest">
                SOLÉRA · Fictional concept
              </p>
            </div>

            <nav aria-label="On this page" className="mt-8 border border-charcoal/10 bg-shell/60 p-5 md:p-6">
              <p className="eyebrow text-forest/70">On this page</p>
              <ol className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                {sections.map((s, i) => (
                  <li key={s.title}>
                    <a
                      href={`#section-${i + 1}`}
                      className="text-[0.88rem] font-light text-charcoal/70 underline-offset-4 hover:text-forest hover:underline"
                    >
                      {String(i + 1).padStart(2, '0')} · {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="mt-12 space-y-12">
              {sections.map((s, i) => (
                <section key={s.title} id={`section-${i + 1}`} className="scroll-mt-28" data-reveal="up">
                  <div className="flex items-baseline gap-4">
                    <span className="font-serif text-2xl font-light text-forest/45">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h2 className="display display-3 text-charcoal">{s.title}</h2>
                  </div>
                  <div className="mt-4 space-y-4 border-l border-charcoal/12 pl-5 sm:ml-2 sm:pl-8">
                    {s.body.map((paragraph, j) => (
                      <p key={j} className="text-[0.96rem] font-light leading-[1.95] text-charcoal/75">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <div className="mt-14 flex flex-col gap-5 border-t border-charcoal/12 pt-7 sm:flex-row sm:items-center sm:justify-between">
              <Link to="/" className="link-line text-forest hover:text-charcoal">
                <ArrowLeft size={14} aria-hidden="true" /> Back to the island
              </Link>
              <Link to="/contact" className="link-line text-forest hover:text-charcoal">
                Questions? Contact the concept team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
