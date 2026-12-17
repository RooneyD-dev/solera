import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import {
  ArrowDown,
  ArrowRight,
  Anchor,
  BedDouble,
  MapPin,
  Sparkles,
  UtensilsCrossed,
  Waves,
} from 'lucide-react'
import { usePageMeta } from '../hooks/usePageMeta'
import { img, imgAlt } from '../data/images'
import { accommodations } from '../data/accommodations'
import { experiences } from '../data/experiences'
import { venues } from '../data/dining'
import { galleryItems } from '../data/gallery'
import { journalArticles } from '../data/journal'
import { wellnessPillars } from '../data/wellness'
import SectionHeading from '../components/ui/SectionHeading'
import IslandExplorer from '../components/sections/IslandExplorer'
import CtaBand from '../components/sections/CtaBand'
import { formatLongDate, formatUSD } from '../utils/format'

const previewStays = accommodations.slice(0, 3)
const previewExperiences = [experiences[0], experiences[2], experiences[3], experiences[1]]
const previewGallery = galleryItems.filter((g) => ['g01', 'g05', 'g14', 'g19', 'g25', 'g21'].includes(g.id))
const previewJournal = journalArticles.slice(0, 2)

export default function Home() {
  usePageMeta({
    title: 'Private Island Resort in the Maldives',
    description:
      'SOLÉRA is a fictional ultra-luxury private island resort in the Maldives. Five villas and residences, four restaurants, a lagoon spa and curated ocean experiences — a world apart, entirely yours.',
    image: '/images/hero-home.jpg',
    path: '/',
  })

  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.35 })
      tl.from('[data-hero="kicker"]', { y: 22, autoAlpha: 0, duration: 0.9 })
        .from('[data-hero="title"]', { y: 70, autoAlpha: 0, duration: 1.35 }, '-=0.55')
        .from('[data-hero="tagline"]', { y: 26, autoAlpha: 0, duration: 1 }, '-=0.85')
        .from('[data-hero="copy"] > *', { y: 24, autoAlpha: 0, duration: 0.9, stagger: 0.12 }, '-=0.7')
        .from('[data-hero="foot"]', { autoAlpha: 0, duration: 1 }, '-=0.5')
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <>
      {/* ------------------------------ Hero ------------------------------ */}
      <section
        ref={heroRef}
        className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-forest-deep text-ivory"
      >
        <img
          src={img('hero-home')}
          alt={imgAlt('hero-home')}
          className="hero-drift absolute inset-0 -z-20 h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(18,21,19,0.55)_0%,rgba(18,21,19,0.08)_35%,rgba(18,21,19,0.78)_100%)]" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(18,21,19,0.34)_0%,transparent_55%)]" />

        <div className="container-x relative w-full pb-14 pt-36 md:pb-20 md:pt-44">
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
            <div>
              <p data-hero="kicker" className="eyebrow flex items-center gap-4 text-ivory/75">
                <span className="inline-block h-px w-10 bg-champagne" aria-hidden="true" />
                Maldives · Private Island · Concept
              </p>
              <h1
                data-hero="title"
                className="display display-hero mt-5 text-ivory"
                aria-label="SOLÉRA — A world apart. Entirely yours."
              >
                SOLÉRA
              </h1>
              <p
                data-hero="tagline"
                className="mt-3 font-serif text-[clamp(1.65rem,3.6vw,2.9rem)] font-light italic leading-tight text-ivory/90 md:mt-5"
              >
                A world apart. Entirely yours.
              </p>
            </div>

            <div data-hero="copy" className="max-w-md lg:pb-3">
              <p className="text-[1rem] font-light leading-[1.9] text-ivory/80 md:text-[1.05rem]">
                A single coral island in the Indian Ocean, given over to five private villas and residences, four
                restaurants, a lagoon spa and the luxury of an unhurried day.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link to="/reservations" className="btn btn-light">
                  Begin your enquiry
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link to="/accommodation" className="btn btn-ghost-light">
                  Explore the villas
                </Link>
              </div>
            </div>
          </div>

          <div
            data-hero="foot"
            className="mt-14 flex flex-wrap items-end justify-between gap-5 border-t border-ivory/15 pt-5 text-[0.62rem] font-medium uppercase tracking-[0.24em] text-ivory/55 md:mt-20"
          >
            <span className="flex items-center gap-4">
              <span className="scroll-hint-line inline-block h-8 w-px bg-ivory/60" aria-hidden="true" />
              <span className="inline-flex items-center gap-2">
                <ArrowDown size={12} aria-hidden="true" /> Scroll to discover
              </span>
            </span>
            <span className="hidden sm:inline">Fictional concept · Not a real resort</span>
            <span>4°N · 73°E — Indian Ocean</span>
          </div>
        </div>
      </section>

      {/* ------------------------------ Brand intro ------------------------------ */}
      <section className="section bg-ivory">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6" data-reveal="up">
              <p className="eyebrow text-forest/70">The island</p>
              <h2 className="display display-1 mt-5 text-charcoal">
                An island that asks
                <br />
                nothing of you.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:col-start-8 lg:pt-12" data-reveal="up">
              <p className="lead text-charcoal/75">
                SOLÉRA is a small coral island in a quiet corner of the Maldives, where the lagoon holds every shade
                of blue and the day is measured by light, tide and appetite.
              </p>
              <p className="mt-5 text-[0.95rem] font-light leading-[1.9] text-charcoal/65">
                There is no schedule here unless you wish for one. Our island team looks after the details — a table
                under the stars, a boat waiting after breakfast, a therapist who knows your name — so that your time
                belongs to no one but you.
              </p>
              <Link to="/resort" className="link-line mt-7 text-forest hover:text-charcoal">
                Discover the resort
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <dl
            className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-charcoal/12 pt-10 md:mt-20 lg:grid-cols-4"
            data-reveal="up"
          >
            {[
              { value: '01', label: 'Private island', note: 'Entirely given over to guests' },
              { value: '05', label: 'Villas & residences', note: 'Each with private pool' },
              { value: '04', label: 'Distinct kitchens', note: 'From lagoon tasting to sand' },
              { value: '24h', label: 'Island host', note: 'A single point of contact' },
            ].map((s) => (
              <div key={s.label}>
                <dt className="font-serif text-5xl font-light leading-none text-forest md:text-6xl">{s.value}</dt>
                <dd className="mt-4">
                  <span className="block text-[0.7rem] font-medium uppercase tracking-[0.22em] text-charcoal">
                    {s.label}
                  </span>
                  <span className="mt-1 block text-[0.82rem] font-light leading-relaxed text-charcoal/55">
                    {s.note}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-[0.7rem] italic text-charcoal/40">
            Figures describe the fictional SOLÉRA concept and are illustrative only.
          </p>
        </div>
      </section>

      {/* ------------------------------ Accommodation preview ------------------------------ */}
      <section className="section bg-shell">
        <div className="container-x">
          <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Stay"
              title={
                <>
                  Villas shaped by the sea,
                  <br />
                  made private for you.
                </>
              }
              intro="From a residence on the western point to a sanctuary suspended above the lagoon — five distinct ways to wake on SOLÉRA."
            />
            <Link to="/accommodation" className="link-line shrink-0 text-forest hover:text-charcoal" data-reveal="up">
              View all villas &amp; residences
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:gap-7">
            {previewStays[0] && (
              <Link
                to={`/accommodation/${previewStays[0].slug}`}
                className="group relative block overflow-hidden bg-forest-deep lg:col-span-7 lg:row-span-2"
                data-reveal="up"
              >
                <div className="relative aspect-[4/3] overflow-hidden lg:aspect-[4/5]">
                  <img
                    src={img(previewStays[0].images[0])}
                    alt={imgAlt(previewStays[0].images[0])}
                    loading="lazy"
                    className="img-cover img-zoom transition-transform duration-[1.6s]"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,21,19,0.28)_0%,transparent_35%,rgba(18,21,19,0.82)_100%)]" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-ivory md:p-9">
                    <p className="eyebrow text-champagne">
                      {previewStays[0].index} · {previewStays[0].collection}
                    </p>
                    <h3 className="display display-2 mt-3 text-ivory">{previewStays[0].name}</h3>
                    <p className="mt-3 max-w-md text-[0.95rem] font-light leading-relaxed text-ivory/75">
                      {previewStays[0].tagline}
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-ivory/75">
                      <span>From {formatUSD(previewStays[0].startingPrice)} / night</span>
                      <span className="inline-flex items-center gap-2 text-ivory transition-colors group-hover:text-champagne">
                        Explore <ArrowRight size={14} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            )}

            {previewStays.slice(1).map((stay, idx) => (
              <Link
                key={stay.slug}
                to={`/accommodation/${stay.slug}`}
                className="group grid overflow-hidden border border-charcoal/10 bg-ivory sm:grid-cols-2 lg:col-span-5 lg:grid-cols-[1fr_1.15fr]"
                data-reveal="up"
                style={{ transitionDelay: `${idx * 60}ms` }}
              >
                <div className="relative aspect-[4/3] overflow-hidden sm:aspect-auto sm:min-h-[250px]">
                  <img
                    src={img(stay.images[0])}
                    alt={imgAlt(stay.images[0])}
                    loading="lazy"
                    className="img-cover img-zoom"
                  />
                </div>
                <div className="flex flex-col justify-between p-6 md:p-7">
                  <div>
                    <p className="eyebrow text-forest/60">
                      {stay.index} · {stay.collection}
                    </p>
                    <h3 className="display display-3 mt-3 text-charcoal">{stay.name}</h3>
                    <p className="mt-3 text-[0.86rem] font-light leading-relaxed text-charcoal/60">
                      {stay.tagline}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-charcoal/10 pt-4">
                    <span className="text-[0.68rem] font-medium uppercase tracking-[0.18em] text-charcoal/65">
                      From {formatUSD(stay.startingPrice)}
                    </span>
                    <ArrowRight
                      size={16}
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

      {/* ------------------------------ Experiences preview ------------------------------ */}
      <section className="section relative overflow-hidden bg-forest-deep text-ivory">
        <div className="pointer-events-none absolute inset-0 opacity-[0.1] [background:radial-gradient(ellipse_at_85%_10%,#B69B70_0,transparent_42%),radial-gradient(ellipse_at_5%_95%,#F5F1E8_0,transparent_38%)]" />
        <div className="container-x relative">
          <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              tone="light"
              eyebrow="Experiences"
              title={
                <>
                  Days you will want
                  <br />
                  to remember slowly.
                </>
              }
              intro="A private yacht at anchor beside a sandbank. The reef at first light. A dhoni drifting toward sunset. Every experience is guided, personal and paced to your day."
            />
            <Link
              to="/experiences"
              className="link-line shrink-0 text-ivory hover:text-champagne"
              data-reveal="up"
            >
              All experiences
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-2 lg:gap-6">
            {previewExperiences[0] && (
              <Link
                to={`/experiences/${previewExperiences[0].slug}`}
                className="group relative block overflow-hidden lg:row-span-2"
                data-reveal="up"
              >
                <div className="relative aspect-[4/3] overflow-hidden lg:aspect-[4/5] lg:min-h-[560px]">
                  <img
                    src={img(previewExperiences[0].images[0])}
                    alt={imgAlt(previewExperiences[0].images[0])}
                    loading="lazy"
                    className="img-cover img-zoom"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,21,19,0.18)_0%,transparent_38%,rgba(18,21,19,0.88)_100%)]" />
                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.64rem] font-medium uppercase tracking-[0.22em] text-champagne">
                      <span>{previewExperiences[0].category}</span>
                      <span className="h-px w-6 bg-ivory/30" aria-hidden="true" />
                      <span className="text-ivory/65">{previewExperiences[0].duration}</span>
                    </div>
                    <h3 className="display display-2 mt-3 text-ivory">{previewExperiences[0].name}</h3>
                    <p className="mt-3 max-w-md text-[0.93rem] font-light leading-relaxed text-ivory/75">
                      {previewExperiences[0].summary}
                    </p>
                    <p className="mt-5 inline-flex items-center gap-2 text-[0.68rem] font-medium uppercase tracking-[0.22em] text-ivory">
                      From {formatUSD(previewExperiences[0].fromPrice)} · Discover
                      <ArrowRight
                        size={14}
                        aria-hidden="true"
                        className="transition-transform duration-500 group-hover:translate-x-1"
                      />
                    </p>
                  </div>
                </div>
              </Link>
            )}

            <div className="grid gap-5 sm:grid-cols-1">
              {previewExperiences.slice(1).map((exp) => (
                <Link
                  key={exp.slug}
                  to={`/experiences/${exp.slug}`}
                  className="group grid grid-cols-[116px_1fr] items-stretch overflow-hidden border border-ivory/12 bg-ivory/[0.045] transition-colors duration-500 hover:bg-ivory/[0.09] sm:grid-cols-[190px_1fr]"
                  data-reveal="up"
                >
                  <div className="relative min-h-[120px] overflow-hidden">
                    <img
                      src={img(exp.images[0])}
                      alt={imgAlt(exp.images[0])}
                      loading="lazy"
                      className="img-cover img-zoom absolute inset-0"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-5 sm:p-6">
                    <p className="text-[0.6rem] font-medium uppercase tracking-[0.22em] text-champagne">
                      {exp.category} · {exp.duration}
                    </p>
                    <h3 className="mt-2 font-serif text-[1.55rem] font-medium leading-tight text-ivory sm:text-[1.75rem]">
                      {exp.name}
                    </h3>
                    <p className="mt-2 hidden text-[0.86rem] font-light leading-relaxed text-ivory/65 sm:block">
                      {exp.summary}
                    </p>
                    <p className="mt-3 flex items-center gap-2 text-[0.66rem] font-medium uppercase tracking-[0.2em] text-ivory/70">
                      From {formatUSD(exp.fromPrice)}
                      <ArrowRight
                        size={13}
                        aria-hidden="true"
                        className="transition-transform duration-500 group-hover:translate-x-1"
                      />
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------ Dining preview ------------------------------ */}
      <section className="section bg-ivory">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6" data-reveal="up">
              <div className="relative">
                <div className="overflow-hidden">
                  <img
                    src={img('hero-dining')}
                    alt={imgAlt('hero-dining')}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-5 right-5 hidden max-w-[220px] bg-forest p-5 text-ivory shadow-xl sm:block md:-right-5">
                  <UtensilsCrossed size={18} aria-hidden="true" className="text-champagne" />
                  <p className="mt-3 font-serif text-xl italic leading-snug">
                    &ldquo;Let the island speak, and add only what makes it clearer.&rdquo;
                  </p>
                  <p className="mt-3 text-[0.6rem] font-medium uppercase tracking-[0.22em] text-ivory/55">
                    The SOLÉRA kitchen philosophy
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 lg:pl-4">
              <SectionHeading
                eyebrow="Dining"
                title={
                  <>
                    Four kitchens,
                    <br />
                    one generous island.
                  </>
                }
                intro="Menus are written each morning around the day’s catch, the garden’s harvest and the mood of the tide — from a twelve-table tasting room above the lagoon to barefoot tables on the sand."
              />
              <ul className="mt-9 border-t border-charcoal/12">
                {venues.map((venue) => (
                  <li key={venue.slug} className="border-b border-charcoal/12" data-reveal="up">
                    <Link
                      to={`/dining#${venue.slug}`}
                      className="group flex items-start justify-between gap-5 py-5 transition-colors hover:text-forest"
                    >
                      <div>
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <h3 className="font-serif text-[1.7rem] font-medium leading-none">{venue.name}</h3>
                          <span className="text-[0.62rem] font-medium uppercase tracking-[0.2em] text-charcoal/45">
                            {venue.kicker} · {venue.setting}
                          </span>
                        </div>
                        <p className="mt-2 max-w-lg text-[0.88rem] font-light leading-relaxed text-charcoal/60">
                          {venue.summary}
                        </p>
                      </div>
                      <ArrowRight
                        size={18}
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-forest transition-transform duration-500 group-hover:translate-x-1"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link to="/dining" className="btn btn-primary mt-9">
                Explore dining
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------ Wellness preview ------------------------------ */}
      <section className="section bg-shell">
        <div className="container-x">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="relative order-2 lg:order-1" data-reveal="left">
              <div className="overflow-hidden">
                <img
                  src={img('wellness-yoga-1')}
                  alt={imgAlt('wellness-yoga-1')}
                  loading="lazy"
                  className="aspect-[5/4] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-2 hidden w-48 overflow-hidden border-4 border-shell shadow-xl sm:block md:right-8 md:w-56">
                <img
                  src={img('wellness-spa-2')}
                  alt={imgAlt('wellness-spa-2')}
                  loading="lazy"
                  className="aspect-square w-full object-cover"
                />
              </div>
            </div>

            <div className="order-1 lg:order-2" data-reveal="right">
              <p className="eyebrow text-forest/70">Wellness</p>
              <h2 className="display display-2 mt-4 text-charcoal">
                The quiet luxury
                <br />
                of being looked after.
              </h2>
              <p className="lead mt-5 max-w-xl text-charcoal/70">
                Overwater treatment pavilions, a sunrise yoga shala and a garden spa devoted to unhurried rest. Nothing
                here is rushed — least of all you.
              </p>
              <ul className="mt-8 space-y-5">
                {wellnessPillars.map((p, i) => (
                  <li key={p.title} className="flex gap-5 border-t border-charcoal/12 pt-5">
                    <span className="font-serif text-2xl font-light leading-none text-forest/50">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-medium text-charcoal">{p.title}</h3>
                      <p className="mt-1.5 text-[0.9rem] font-light leading-relaxed text-charcoal/65">{p.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link to="/wellness" className="btn btn-primary">
                  Enter the spa
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
                <Link to="/wellness#treatments" className="btn btn-outline">
                  View treatments
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------ Island explorer ------------------------------ */}
      <section className="section relative overflow-hidden bg-forest-deep text-ivory">
        <div className="container-x relative">
          <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              tone="light"
              eyebrow="The island from above"
              title={
                <>
                  One small island.
                  <br />
                  A world of your own.
                </>
              }
              intro="An interactive aerial view: drift across the lagoon and explore the places that make up a day on SOLÉRA. Select any marker to begin."
            />
            <Link to="/destination" className="link-line shrink-0 text-ivory hover:text-champagne" data-reveal="up">
              Explore the destination
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12" data-reveal="up">
            <IslandExplorer />
          </div>
          <p className="mt-5 flex items-start gap-2 text-[0.72rem] italic leading-relaxed text-ivory/40">
            <MapPin size={13} aria-hidden="true" className="mt-0.5 shrink-0" />
            Conceptual aerial illustration for the fictional SOLÉRA island. Marker positions are illustrative and the
            view is not a navigational map.
          </p>
        </div>
      </section>

      {/* ------------------------------ Gallery strip ------------------------------ */}
      <section className="section bg-ivory">
        <div className="container-x">
          <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Gallery"
              title="Moments between the moments."
              intro="Light on the lagoon, a table laid under the palms, the first stretch of morning. Glimpses of life on the island."
            />
            <Link to="/gallery" className="link-line shrink-0 text-forest hover:text-charcoal" data-reveal="up">
              Enter the gallery
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[190px] md:grid-cols-4 md:gap-4" data-reveal="up">
            {previewGallery.map((item, i) => (
              <Link
                key={item.id}
                to="/gallery"
                className={[
                  'group relative block overflow-hidden bg-forest-deep',
                  i === 0 ? 'col-span-2 row-span-2' : '',
                  i === 4 ? 'md:row-span-2' : '',
                ].join(' ')}
              >
                <img
                  src={img(item.image)}
                  alt={imgAlt(item.image)}
                  loading="lazy"
                  className="img-cover img-zoom absolute inset-0"
                />
                <div className="absolute inset-0 bg-forest-deep/0 transition-colors duration-500 group-hover:bg-forest-deep/35" />
                <span className="absolute bottom-3 left-3 bg-forest-deep/65 px-2.5 py-1.5 text-[0.58rem] font-medium uppercase tracking-[0.2em] text-ivory/90 opacity-0 backdrop-blur-sm transition-opacity duration-500 group-hover:opacity-100">
                  {item.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------ Journal preview ------------------------------ */}
      <section className="section bg-white">
        <div className="container-x">
          <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="The Journal"
              title="Notes from a slower world."
              intro="Essays and observations on island living, barefoot architecture, reef life and the art of doing very little."
            />
            <Link to="/journal" className="link-line shrink-0 text-forest hover:text-charcoal" data-reveal="up">
              Read the journal
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 md:gap-10">
            {previewJournal.map((article) => (
              <article key={article.slug} data-reveal="up">
                <Link to={`/journal/${article.slug}`} className="group block">
                  <div className="overflow-hidden bg-forest-deep">
                    <img
                      src={img(article.image)}
                      alt={imgAlt(article.image)}
                      loading="lazy"
                      className="img-zoom aspect-[16/10] w-full object-cover"
                    />
                  </div>
                  <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.64rem] font-medium uppercase tracking-[0.22em] text-forest/65">
                    <span>{article.category}</span>
                    <span className="h-px w-5 bg-charcoal/20" aria-hidden="true" />
                    <span className="text-charcoal/45">{article.readTime}</span>
                  </div>
                  <h3 className="display display-3 mt-3 text-charcoal decoration-forest/30 decoration-1 underline-offset-[6px] transition-colors group-hover:text-forest">
                    {article.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-[0.93rem] font-light leading-[1.85] text-charcoal/65">
                    {article.excerpt}
                  </p>
                  <div className="mt-4 flex items-center gap-4 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-charcoal/45">
                    <time dateTime={article.date}>{formatLongDate(article.date)}</time>
                    <span className="inline-flex items-center gap-1.5 text-forest">
                      Read essay <ArrowRight size={13} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-16 grid gap-4 border-t border-charcoal/10 pt-10 sm:grid-cols-2 lg:grid-cols-4" data-reveal="up">
            {[
              { icon: BedDouble, label: 'Villas & residences', to: '/accommodation' },
              { icon: Anchor, label: 'Curated experiences', to: '/experiences' },
              { icon: Sparkles, label: 'Spa & wellness', to: '/wellness' },
              { icon: Waves, label: 'The island', to: '/destination' },
            ].map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="group flex items-center justify-between gap-4 border border-charcoal/10 px-5 py-5 transition-colors hover:border-forest/40 hover:bg-ivory"
              >
                <span className="flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-charcoal/75">
                  <l.icon size={17} aria-hidden="true" className="text-forest" />
                  {l.label}
                </span>
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="text-forest transition-transform duration-500 group-hover:translate-x-1"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
