import { useRef, useState, type PointerEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MapPin } from 'lucide-react'
import { img, imgAlt } from '../../data/images'

type Poi = {
  id: string
  n: string
  label: string
  kicker: string
  title: string
  text: string
  x: number
  y: number
  to: string
  toLabel: string
}

const POIS: Poi[] = [
  {
    id: 'jetty',
    n: '01',
    label: 'Arrival Jetty',
    kicker: 'Welcome',
    title: 'Arrival Jetty',
    text: 'Step off the boat into shade, cold towels and a chilled drink. From here, a buggy or bicycle carries you to your villa in minutes.',
    x: 25,
    y: 69,
    to: '/destination',
    toLabel: 'Plan your arrival',
  },
  {
    id: 'villas',
    n: '02',
    label: 'Lagoon Villas',
    kicker: 'Stay',
    title: 'Lagoon Villas & Residences',
    text: 'Five private residences and villas, each with its own pool, terrace and outlook — from the outer lagoon to walled garden seclusion.',
    x: 66,
    y: 47,
    to: '/accommodation',
    toLabel: 'Explore the villas',
  },
  {
    id: 'reef',
    n: '03',
    label: 'House Reef',
    kicker: 'Ocean',
    title: 'House Reef',
    text: 'A coral garden a few fin-kicks from the beach. Snorkel with a marine guide or drift slowly on your own as reef life unfolds beneath you.',
    x: 81,
    y: 73,
    to: '/experiences',
    toLabel: 'Discover the reef',
  },
  {
    id: 'sandbank',
    n: '04',
    label: 'The Sandbank',
    kicker: 'Seclusion',
    title: 'The Western Sandbank',
    text: 'A ribbon of white sand that appears at low tide. The setting for private picnics, sunset proposals and candlelit dinners for two.',
    x: 14,
    y: 31,
    to: '/experiences',
    toLabel: 'Private moments',
  },
  {
    id: 'spa',
    n: '05',
    label: 'Garden & Spa',
    kicker: 'Wellness',
    title: 'Garden & Spa Sanctuary',
    text: 'Overwater treatment pavilions, a garden spa and a sunrise yoga shala sit quietly apart from the life of the island.',
    x: 42,
    y: 56,
    to: '/wellness',
    toLabel: 'Enter the spa',
  },
  {
    id: 'dining',
    n: '06',
    label: 'AUREL & TIDE',
    kicker: 'Dining',
    title: 'AUREL, TIDE & The Palm',
    text: 'Fine dining above the lagoon, barefoot grills on the sand and long garden lunches — three kitchens shaped by the day’s catch and harvest.',
    x: 54,
    y: 32,
    to: '/dining',
    toLabel: 'View dining',
  },
]

/**
 * 2.5D aerial island explorer: a real aerial photograph given depth through
 * subtle perspective parallax, with interactive points of interest.
 * On touch devices, small screens or with reduced motion, pointer-tilt is
 * disabled while the hotspots and information panel remain fully usable.
 */
export default function IslandExplorer() {
  const [activeId, setActiveId] = useState('villas')
  const sceneRef = useRef<HTMLDivElement>(null)
  const active = POIS.find((p) => p.id === activeId) ?? POIS[0]

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (window.matchMedia('(pointer: coarse)').matches) return
    const el = sceneRef.current
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    if (!el) return
    el.style.transitionDuration = '120ms'
    el.style.transform = `translate3d(${(-nx * 16).toFixed(1)}px, ${(-ny * 12).toFixed(1)}px, 0) rotateX(${(ny * -3.2).toFixed(2)}deg) rotateY(${(nx * 4.2).toFixed(2)}deg) scale(1.055)`
  }

  const handleLeave = () => {
    const el = sceneRef.current
    if (!el) return
    el.style.transitionDuration = '900ms'
    el.style.transform = 'translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg) scale(1)'
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.55fr_1fr] lg:gap-8">
      <div
        className="explorer-viewport aspect-[4/3] w-full border border-ivory/10 shadow-[0_40px_90px_-50px_rgba(0,0,0,0.8)] sm:aspect-[16/11] lg:aspect-auto lg:min-h-[540px]"
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
      >
        <div ref={sceneRef} className="explorer-scene">
          <img
            src={img('explorer-base')}
            alt={imgAlt('explorer-base')}
            className="explorer-layer h-full w-full object-cover"
            loading="lazy"
          />
          <div className="explorer-layer bg-[radial-gradient(ellipse_at_50%_45%,transparent_35%,rgba(10,25,22,0.72)_100%)]" />
          <div className="explorer-layer bg-[linear-gradient(180deg,rgba(22,43,38,0.22)_0%,transparent_35%,rgba(22,43,38,0.4)_100%)]" />

          {POIS.map((poi) => (
            <button
              key={poi.id}
              type="button"
              className="poi"
              style={{ left: `${poi.x}%`, top: `${poi.y}%` }}
              aria-pressed={activeId === poi.id}
              aria-label={`${poi.title} — show details`}
              aria-controls="explorer-poi-panel"
              onClick={() => setActiveId(poi.id)}
            >
              <span className="poi-label">{poi.label}</span>
              <span className="poi-dot font-serif" aria-hidden="true">
                {poi.n}
              </span>
            </button>
          ))}
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex items-end justify-between gap-4 p-4 sm:p-6">
          <p className="flex items-center gap-2 bg-forest-deep/70 px-3 py-2 text-[0.6rem] font-medium uppercase tracking-[0.22em] text-ivory/75 backdrop-blur-sm">
            <MapPin size={12} aria-hidden="true" className="text-champagne" />
            Aerial island explorer
          </p>
          <p className="hidden bg-forest-deep/60 px-3 py-2 text-[0.6rem] uppercase tracking-[0.2em] text-ivory/50 backdrop-blur-sm md:block">
            Move cursor to tilt
          </p>
        </div>
      </div>

      <div className="flex flex-col border border-ivory/12 bg-ivory/[0.04]">
        <div id="explorer-poi-panel" aria-live="polite" className="flex-1 p-6 sm:p-8">
          <p className="eyebrow text-champagne">
            {active.n} · {active.kicker}
          </p>
          <h3 className="display display-3 mt-4 text-ivory">{active.title}</h3>
          <p className="mt-4 text-[0.95rem] font-light leading-[1.85] text-ivory/70">{active.text}</p>
          <Link
            to={active.to}
            className="link-line mt-6 text-ivory transition-colors hover:text-champagne"
          >
            {active.toLabel}
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <div className="border-t border-ivory/12 p-4 sm:p-5">
          <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-2">
            {POIS.map((poi) => (
              <li key={poi.id}>
                <button
                  type="button"
                  onClick={() => setActiveId(poi.id)}
                  aria-pressed={activeId === poi.id}
                  className={[
                    'flex min-h-[44px] w-full items-center gap-2.5 px-3 py-2 text-left text-[0.72rem] font-medium uppercase tracking-[0.16em] transition-colors',
                    activeId === poi.id
                      ? 'bg-ivory text-forest'
                      : 'text-ivory/60 hover:bg-ivory/10 hover:text-ivory',
                  ].join(' ')}
                >
                  <span className="font-serif text-sm normal-case tracking-normal">{poi.n}</span>
                  {poi.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
