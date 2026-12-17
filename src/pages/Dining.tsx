import { Link } from 'react-router-dom'
import { ArrowDown, ArrowRight, Clock, UtensilsCrossed } from 'lucide-react'
import { usePageMeta } from '../hooks/usePageMeta'
import { img, imgAlt } from '../data/images'
import { venues } from '../data/dining'
import PageHero from '../components/ui/PageHero'
import QuickEnquiryForm from '../components/ui/QuickEnquiryForm'

const sectionBackgrounds = ['bg-ivory', 'bg-shell', 'bg-ivory', 'bg-shell']

export default function Dining() {
  usePageMeta({
    title: 'Dining',
    description:
      'Dining at SOLÉRA, a fictional private island resort in the Maldives: AUREL signature dining above the lagoon, TIDE on the beach, THE PALM in the garden and the private SOLÉRA CELLAR.',
    image: '/images/hero-dining.jpg',
    path: '/dining',
  })

  const interestOptions = [...venues.map((v) => v.name), 'Private dining or celebration']

  return (
    <>
      <PageHero
        image="hero-dining"
        kicker="Dining"
        title={
          <>
            Four kitchens.
            <br />
            One island&apos;s rhythm.
          </>
        }
        subtitle="Menus are written each morning around the day’s catch, the garden’s harvest and the mood of the tide — from a twelve-table tasting room above the lagoon to barefoot tables on the sand."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Dining' }]}
      >
        <nav aria-label="Dining venues" className="flex flex-wrap gap-x-7 gap-y-3">
          {venues.map((v) => (
            <a
              key={v.slug}
              href={`#${v.slug}`}
              className="link-line text-ivory hover:text-champagne"
            >
              {v.name}
            </a>
          ))}
          <a href="#dining-enquiry" className="link-line text-ivory hover:text-champagne">
            Enquiries
          </a>
        </nav>
      </PageHero>

      {/* Intro */}
      <section className="bg-ivory">
        <div className="container-x grid gap-8 py-14 md:grid-cols-12 md:py-20">
          <div className="md:col-span-5" data-reveal="up">
            <p className="eyebrow text-forest/70">The philosophy</p>
            <h2 className="display display-2 mt-4 text-charcoal">
              Cooked simply.
              <br />
              Remembered long.
            </h2>
          </div>
          <div className="md:col-span-6 md:col-start-7" data-reveal="up">
            <p className="lead text-charcoal/70">
              Good island cooking begins with extraordinary ingredients and the confidence to treat them simply. Our
              kitchens work with the morning’s catch, herbs and greens from the island garden, and fruit picked ripe
              that day.
            </p>
            <p className="mt-4 text-[0.92rem] font-light leading-relaxed text-charcoal/60">
              Whether you choose a tasting menu at AUREL or a barefoot lunch at THE PALM, the philosophy is the same:
              let the island speak, and add only what makes it clearer.
            </p>
          </div>
        </div>
      </section>

      {/* Venues */}
      {venues.map((venue, index) => {
        const mainIdx = venue.slug === 'aurel' ? 1 : 0
        const mainImage = venue.images[mainIdx] ?? venue.images[0]
        const thumbs = venue.images.filter((_, i) => i !== mainIdx).slice(0, 3)
        const reverse = index % 2 === 1

        return (
          <section
            key={venue.slug}
            id={venue.slug}
            className={`section scroll-mt-28 ${sectionBackgrounds[index % sectionBackgrounds.length]}`}
          >
            <div className="container-x">
              <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
                {/* Visual */}
                <div className={['lg:col-span-7', reverse ? 'lg:order-2' : ''].join(' ')} data-reveal="up">
                  <figure className="relative overflow-hidden bg-forest-deep">
                    <img
                      src={img(mainImage)}
                      alt={imgAlt(mainImage)}
                      loading="lazy"
                      className="img-zoom aspect-[4/3] w-full object-cover md:aspect-[16/11]"
                    />
                    <span className="absolute left-5 top-5 bg-forest-deep/80 px-3 py-2 text-[0.6rem] font-medium uppercase tracking-[0.24em] text-ivory backdrop-blur-sm">
                      {venue.setting}
                    </span>
                  </figure>
                  {thumbs.length > 0 && (
                    <div className="mt-3 grid grid-cols-3 gap-3">
                      {thumbs.map((key) => (
                        <figure key={key} className="overflow-hidden bg-forest-deep">
                          <img
                            src={img(key)}
                            alt={imgAlt(key)}
                            loading="lazy"
                            className="aspect-[4/3] w-full object-cover transition-transform duration-[1.4s] [transition-timing-function:var(--ease-silk)] hover:scale-[1.04]"
                          />
                        </figure>
                      ))}
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className={['flex flex-col lg:col-span-5', reverse ? 'lg:order-1' : ''].join(' ')} data-reveal="up">
                  <div className="flex items-center gap-4">
                    <span className="font-serif text-3xl font-light text-charcoal/35">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="h-px w-8 bg-charcoal/20" aria-hidden="true" />
                    <span className="eyebrow text-forest/65">{venue.kicker}</span>
                  </div>
                  <h2 className="display display-1 mt-4 text-charcoal">{venue.name}</h2>
                  <p className="mt-4 font-serif text-xl font-light italic leading-snug text-forest md:text-2xl">
                    {venue.summary}
                  </p>

                  <div className="mt-5 space-y-4">
                    {venue.description.map((para, i) => (
                      <p key={i} className="text-[0.93rem] font-light leading-[1.9] text-charcoal/65">
                        {para}
                      </p>
                    ))}
                  </div>

                  <dl className="mt-7 border-y border-charcoal/12">
                    <div className="flex flex-col gap-1 border-b border-charcoal/10 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                      <dt className="inline-flex items-center gap-2 text-[0.62rem] font-medium uppercase tracking-[0.22em] text-charcoal/45">
                        <Clock size={13} aria-hidden="true" /> Hours
                      </dt>
                      <dd className="text-[0.88rem] text-charcoal/75">{venue.hours}</dd>
                    </div>
                    <div className="flex flex-col gap-1 border-b border-charcoal/10 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                      <dt className="inline-flex items-center gap-2 text-[0.62rem] font-medium uppercase tracking-[0.22em] text-charcoal/45">
                        <UtensilsCrossed size={13} aria-hidden="true" /> Seating
                      </dt>
                      <dd className="text-[0.88rem] text-charcoal/75">{venue.seating}</dd>
                    </div>
                    <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                      <dt className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-charcoal/45">
                        Dress
                      </dt>
                      <dd className="text-[0.88rem] text-charcoal/75">{venue.dressCode}</dd>
                    </div>
                  </dl>

                  <div className="mt-7">
                    <h3 className="eyebrow text-forest/70">A taste of the menu</h3>
                    <ol className="mt-4 border-t border-charcoal/12">
                      {venue.menu.map((m) => (
                        <li
                          key={m.course}
                          className="grid gap-1 border-b border-charcoal/12 py-3.5 sm:grid-cols-[92px_1fr] sm:gap-4"
                        >
                          <span className="pt-1 text-[0.58rem] font-medium uppercase tracking-[0.22em] text-charcoal/40">
                            {m.course}
                          </span>
                          <div>
                            <p className="font-serif text-[1.12rem] font-medium leading-snug text-charcoal">
                              {m.dish}
                            </p>
                            <p className="mt-0.5 text-[0.82rem] font-light italic text-charcoal/55">{m.note}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                    <p className="mt-3 text-[0.7rem] italic leading-relaxed text-charcoal/45">
                      Sample menu for illustration; dishes change with the day’s catch and garden harvest.
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
                    {venue.notes.map((n) => (
                      <span key={n} className="inline-flex items-start gap-2 text-[0.78rem] font-light text-charcoal/60">
                        <span className="mt-[0.5em] h-1 w-1 shrink-0 rounded-full bg-champagne" aria-hidden="true" />
                        {n}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8">
                    <Link to={`/dining#dining-enquiry`} className="btn btn-primary">
                      Enquire about {venue.name}
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )
      })}

      {/* Enquiry */}
      <section id="dining-enquiry" className="section scroll-mt-28 bg-ivory">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4" data-reveal="up">
              <p className="eyebrow text-forest/70">Tables &amp; private dining</p>
              <h2 className="display display-2 mt-4 text-charcoal">
                A table for
                <br />
                the evening?
              </h2>
              <p className="mt-5 text-[0.95rem] font-light leading-[1.9] text-charcoal/65">
                Tell us where you would like to dine and when. For celebrations, private dinners and the SOLÉRA CELLAR,
                share a little about the occasion and we will help shape the menu.
              </p>
              <p className="mt-5 border-l-2 border-champagne pl-5 text-[0.86rem] font-light leading-relaxed text-charcoal/60">
                Demonstration form: entries stay in your browser, are never transmitted or stored, and no table is
                reserved.
              </p>
              <div className="mt-8 flex items-center gap-4 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-charcoal/45">
                <ArrowDown size={14} aria-hidden="true" className="text-forest" />
                Fill in the enquiry form
              </div>
            </div>
            <div className="lg:col-span-8" data-reveal="up">
              <QuickEnquiryForm
                title="Dining enquiry"
                intro="Choose a restaurant or private dining, add your preferred date, and send the demonstration enquiry."
                interests={interestOptions}
                submitLabel="Send dining enquiry"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
