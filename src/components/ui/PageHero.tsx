import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { img, imgAlt } from '../../data/images'

type Crumb = { label: string; to?: string }

type PageHeroProps = {
  image: string
  kicker: string
  title: ReactNode
  subtitle?: ReactNode
  crumbs?: Crumb[]
  meta?: { label: string; value: string }[]
  children?: ReactNode
  size?: 'tall' | 'compact'
}

export default function PageHero({
  image,
  kicker,
  title,
  subtitle,
  crumbs,
  meta,
  children,
  size = 'tall',
}: PageHeroProps) {
  return (
    <section
      className={[
        'relative isolate flex w-full items-end overflow-hidden bg-forest-deep text-ivory',
        size === 'tall' ? 'min-h-[72svh] pb-16 pt-36 md:min-h-[80svh] md:pb-24 md:pt-48' : 'min-h-[56svh] pb-14 pt-36 md:min-h-[62svh] md:pb-20 md:pt-44',
      ].join(' ')}
    >
      <img
        src={img(image)}
        alt={imgAlt(image)}
        className="hero-drift absolute inset-0 -z-20 h-full w-full object-cover"
        fetchPriority="high"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(18,21,19,0.62)_0%,rgba(18,21,19,0.22)_38%,rgba(18,21,19,0.78)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_20%,rgba(182,155,112,0.16),transparent_55%)]" />

      <div className="container-x relative">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-7">
            <ol className="flex flex-wrap items-center gap-2 text-[0.66rem] font-medium uppercase tracking-[0.2em] text-ivory/60">
              {crumbs.map((c, i) => (
                <li key={`${c.label}-${i}`} className="flex items-center gap-2">
                  {i > 0 && <ChevronRight size={11} aria-hidden="true" className="text-ivory/35" />}
                  {c.to ? (
                    <Link to={c.to} className="transition-colors hover:text-ivory">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-ivory/90" aria-current="page">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <p className="eyebrow text-champagne">{kicker}</p>
        <h1 className="display display-1 mt-5 max-w-5xl">{title}</h1>
        {subtitle && (
          <div className="lead mt-6 max-w-2xl text-ivory/80">{subtitle}</div>
        )}
        {children && <div className="mt-8">{children}</div>}

        {meta && meta.length > 0 && (
          <dl className="mt-10 grid max-w-4xl grid-cols-2 gap-x-8 gap-y-5 border-t border-ivory/15 pt-6 sm:grid-cols-4">
            {meta.map((m) => (
              <div key={m.label}>
                <dt className="text-[0.6rem] font-medium uppercase tracking-[0.24em] text-ivory/50">{m.label}</dt>
                <dd className="mt-1.5 font-serif text-xl text-ivory">{m.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  )
}
