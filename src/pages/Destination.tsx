import { Link } from 'react-router-dom'
import { ArrowRight, Check, Compass, MapPin, Plane, Ship, Sun, Waves, Wind } from 'lucide-react'
import { usePageMeta } from '../hooks/usePageMeta'
import { img, imgAlt } from '../data/images'
import PageHero from '../components/ui/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import IslandExplorer from '../components/sections/IslandExplorer'
import CtaBand from '../components/sections/CtaBand'

const seasons = [
  {
    icon: Sun,
    label: 'Dry season',
    value: 'November – April',
    text: 'Long sunshine, calmer seas and excellent visibility for the reef. The island’s brightest, busiest months.',
  },
  {
    icon: Wind,
    label: 'Green season',
    value: 'May – October',
    text: 'Warm, humid days with passing showers that rinse the sky clean. Lush gardens, dramatic light and quieter beaches.',
  },
  {
    icon: Waves,
    label: 'Sea temperature',
    value: '28 – 30°C',
    text: 'The lagoon stays bath-warm all year — made for long swims, snorkelling and lingering on the sandbar.',
  },
  {
    icon: Compass,
    label: 'Air temperature',
    value: '26 – 31°C',
    text: 'Tropical warmth with a steady sea breeze. Evenings are soft, and a light layer is all you might need.',
  },
]

const arrivalSteps = [
  { n: '01', title: 'Land in Malé', text: 'Velana International Airport (MLE) is the gateway to the Maldives, with direct flights from major hubs across Asia, the Middle East and Europe.' },
  { n: '02', title: 'Meet your host', text: 'A SOLÉRA host meets you in the arrivals hall, helps with luggage and escorts you to your seaplane or private boat transfer.' },
  { n: '03', title: 'Transfer to the island', text: 'A scenic seaplane flight of around 35 minutes, or a private speedboat ride of around 50 minutes across the atoll. Timings are illustrative.' },
  { n: '04', title: 'Arrive and exhale', text: 'Cold towel, chilled drink, buggy to your villa. Within the hour you can be barefoot on your deck with the lagoon at your feet.' },
]

export default function Destination() {
  usePageMeta({
    title: 'Destination & Island Explorer',
    description:
      'Discover the destination of SOLÉRA, a fictional private island resort in the Maldives — explore an interactive 2.5D aerial island map, seasons, and seaplane or private boat arrival.',
    image: '/images/hero-destination.jpg',
    path: '/destination',
  })

  return (
    <>
      <PageHero
        image="hero-destination"
        kicker="Destination"
        title={
          <>
            A small island in
            <br />
            a very large blue.
          </>
        }
        subtitle="Scattered across the equator like rings of jade and sapphire, the 26 atolls of the Maldives hold fewer than 200 inhabited islands. SOLÉRA occupies one small, extraordinarily peaceful corner of them."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Destination' }]}
        meta={[
          { label: 'Location', value: 'Maldives · Indian Ocean' },
          { label: 'Transfer', value: 'Seaplane or private boat' },
          { label: 'Time zone', value: 'GMT +5' },
          { label: 'Climate', value: 'Tropical · 26–31°C' },
        ]}
      />

      {/* Where you are */}
      <section className="section bg-ivory">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5" data-reveal="up">
              <p className="eyebrow text-forest/70">Where you are</p>
              <h2 className="display display-1 mt-5 text-charcoal">
                An atoll is
                <br />
                a world within
                <br />
                a world.
              </h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 lg:pt-8" data-reveal="up">
              <p className="lead text-charcoal/75">
                Each atoll is the rim of a vanished volcano, built upward over millennia by coral and crowned with
                white sand. Inside the rim, the lagoon holds water so clear that a boat appears to float on light.
              </p>
              <p className="mt-5 text-[0.95rem] font-light leading-[1.9] text-charcoal/65">
                From the air, the colours tell the story: pale aquamarine over sand, luminous turquoise above coral
                gardens, then a sudden, breathtaking indigo where the reef drops away into the deep ocean. Once you
                have seen it from a seaplane window, you never quite forget it.
              </p>
              <p className="mt-5 text-[0.95rem] font-light leading-[1.9] text-charcoal/65">
                <span className="text-charcoal/45">Note:</span> SOLÉRA and its atoll are a fictional creation. The
                descriptions here are inspired by the real Maldives, while places, transfer times and markers on this
                site are invented for the concept.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/experiences" className="btn btn-primary">
                  Explore the reef &amp; ocean
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
                <a href="#explorer" className="btn btn-outline">
                  Open the island map
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 2.5D aerial explorer */}
      <section id="explorer" className="section scroll-mt-28 relative overflow-hidden bg-forest-deep text-ivory">
        <div className="pointer-events-none absolute inset-0 opacity-[0.08] [background:radial-gradient(ellipse_at_80%_0%,#B69B70_0,transparent_40%),radial-gradient(ellipse_at_10%_100%,#F5F1E8_0,transparent_38%)]" />
        <div className="container-x relative">
          <SectionHeading
            tone="light"
            eyebrow="2.5D aerial explorer"
            title="The island, from above."
            intro="Drift your cursor across the aerial view to feel the island’s depth, then choose a numbered marker to explore. On touch devices and with reduced-motion settings, the tilt is disabled and the markers remain fully interactive."
          />
          <div className="mt-12" data-reveal="up">
            <IslandExplorer />
          </div>
          <div className="mt-6 flex flex-col gap-3 text-[0.74rem] italic leading-relaxed text-ivory/45 sm:flex-row sm:items-start sm:justify-between sm:gap-10">
            <p className="flex max-w-3xl items-start gap-2">
              <MapPin size={13} aria-hidden="true" className="mt-0.5 shrink-0" />
              A 2.5D photographic explorer built from a real aerial photograph. The island and marker positions are a
              conceptual illustration for the fictional SOLÉRA and are not a navigational map.
            </p>
            <p className="shrink-0">Aerial photography: Pexels License</p>
          </div>
        </div>
      </section>

      {/* Seasons */}
      <section className="section bg-shell">
        <div className="container-x">
          <SectionHeading
            eyebrow="When to visit"
            title="There is no wrong season."
            intro="The Maldives is a year-round destination. The two seasons bring different moods rather than different climates, and each has its own quiet pleasures."
          />
          <div className="mt-12 grid gap-px overflow-hidden border border-charcoal/10 bg-charcoal/10 sm:grid-cols-2 lg:grid-cols-4">
            {seasons.map((s) => (
              <article key={s.label} className="bg-ivory p-7 md:p-8" data-reveal="up">
                <s.icon size={22} strokeWidth={1.4} aria-hidden="true" className="text-forest" />
                <p className="mt-6 text-[0.62rem] font-medium uppercase tracking-[0.24em] text-charcoal/45">{s.label}</p>
                <h3 className="mt-1.5 font-serif text-[1.7rem] font-medium leading-tight text-charcoal">{s.value}</h3>
                <p className="mt-3 text-[0.88rem] font-light leading-[1.85] text-charcoal/65">{s.text}</p>
              </article>
            ))}
          </div>
          <p className="mt-5 text-[0.72rem] italic text-charcoal/45">
            Seasonal notes and temperatures are illustrative and describe the real Maldives generally, not a real
            SOLÉRA forecast.
          </p>
        </div>
      </section>

      {/* Arrival */}
      <section className="section bg-ivory">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4" data-reveal="up">
              <p className="eyebrow text-forest/70">Arrival</p>
              <h2 className="display display-1 mt-5 text-charcoal">
                The journey is
                <br />
                part of the stay.
              </h2>
              <p className="lead mt-6 text-charcoal/70">
                From the moment you land in Malé, you are looked after. Your host meets you at the airport and stays
                with you until the island has you in its sway.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                <div className="overflow-hidden border border-charcoal/10 bg-white">
                  <img
                    src={img('journal-arrival')}
                    alt={imgAlt('journal-arrival')}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="p-5 md:p-6">
                    <p className="flex items-center gap-2 eyebrow text-forest/70">
                      <Plane size={14} aria-hidden="true" /> By seaplane
                    </p>
                    <p className="mt-2 text-[0.9rem] font-light leading-relaxed text-charcoal/65">
                      A scenic flight over the atoll’s rings of colour, around 35 minutes. Seaplanes operate in
                      daylight hours only, so daytime arrivals are recommended.
                    </p>
                  </div>
                </div>
                <div className="overflow-hidden border border-charcoal/10 bg-white">
                  <img
                    src={img('exp-water-1')}
                    alt={imgAlt('exp-water-1')}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="p-5 md:p-6">
                    <p className="flex items-center gap-2 eyebrow text-forest/70">
                      <Ship size={14} aria-hidden="true" /> By private boat
                    </p>
                    <p className="mt-2 text-[0.9rem] font-light leading-relaxed text-charcoal/65">
                      For flexible timing or later arrivals, a private speedboat crosses the lagoon in around 50
                      minutes, with cold towels and refreshments on board.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 lg:col-start-6" data-reveal="up">
              <ol className="border-t border-charcoal/14">
                {arrivalSteps.map((s) => (
                  <li key={s.n} className="grid gap-3 border-b border-charcoal/14 py-7 sm:grid-cols-[80px_1fr] sm:gap-6">
                    <span className="font-serif text-3xl font-light text-forest/45">{s.n}</span>
                    <div>
                      <h3 className="font-serif text-[1.65rem] font-medium leading-tight text-charcoal">{s.title}</h3>
                      <p className="mt-2 max-w-xl text-[0.93rem] font-light leading-[1.85] text-charcoal/65">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-8 border border-charcoal/10 bg-shell p-6 md:p-8">
                <p className="eyebrow text-forest/70">Good to know</p>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {[
                    'No visa required for stays under 30 days (illustrative)',
                    'International flights arrive at Velana International (MLE)',
                    'Seaplane luggage limits apply — we advise on packing',
                    'Our team helps coordinate timings once flights are known',
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-2.5 text-[0.86rem] font-light leading-relaxed text-charcoal/70">
                      <Check size={14} aria-hidden="true" className="mt-1 shrink-0 text-forest" />
                      {t}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-[0.72rem] italic leading-relaxed text-charcoal/45">
                  Transfer arrangements, timings and entry notes are illustrative for the fictional SOLÉRA concept
                  and are not travel advice.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Island Life strip */}
      <section className="section bg-white">
        <div className="container-x">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Island life"
              title="A few frames from the atoll."
              intro="Warm light, clear water and the unhurried texture of a day on a small island."
            />
            <Link to="/gallery" className="link-line shrink-0 text-forest hover:text-charcoal" data-reveal="up">
              View gallery <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4" data-reveal="up">
            {['exp-island-2', 'journal-travel', 'exp-culture-2', 'exp-sunset-1'].map((key) => (
              <figure key={key} className="overflow-hidden bg-forest-deep">
                <img
                  src={img(key)}
                  alt={imgAlt(key)}
                  loading="lazy"
                  className="img-zoom aspect-[4/5] w-full object-cover"
                />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="The journey begins"
        title="Let the island come into view."
        text="Share your dates and we will help you imagine the arrival — the flight, the boat, the first glimpse of the lagoon — and everything that follows."
      />
    </>
  )
}
