import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { usePageMeta } from '../hooks/usePageMeta'
import { img, imgAlt } from '../data/images'
import { galleryCategories, galleryItems } from '../data/gallery'
import PageHero from '../components/ui/PageHero'
import CtaBand from '../components/sections/CtaBand'
import { useScrollLock } from '../hooks/useScrollLock'

type Category = (typeof galleryCategories)[number]

const aspectFor = (span?: 'tall' | 'wide' | 'normal') => {
  if (span === 'tall') return 'aspect-[3/4]'
  if (span === 'wide') return 'aspect-[4/3]'
  return 'aspect-square'
}

export default function Gallery() {
  usePageMeta({
    title: 'Gallery',
    description:
      'A visual gallery of SOLÉRA, a fictional private island resort in the Maldives — architecture, villas, ocean, dining, wellness, experiences and island life.',
    image: '/images/hero-gallery.jpg',
    path: '/gallery',
  })

  const [category, setCategory] = useState<Category>('All')
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)

  const items = category === 'All' ? galleryItems : galleryItems.filter((g) => g.category === category)
  const isOpen = activeIndex !== null
  const active = isOpen ? items[activeIndex] : undefined

  useScrollLock(isOpen)

  useEffect(() => {
    setActiveIndex(null)
  }, [category])

  const close = () => {
    setActiveIndex(null)
    triggerRef.current?.focus()
  }

  const next = () => {
    if (activeIndex === null) return
    setActiveIndex((activeIndex + 1) % items.length)
  }

  const prev = () => {
    if (activeIndex === null) return
    setActiveIndex((activeIndex - 1 + items.length) % items.length)
  }

  useEffect(() => {
    if (!isOpen) return
    closeButtonRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        close()
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        setActiveIndex((i) => (i === null ? i : (i + 1) % items.length))
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        setActiveIndex((i) => (i === null ? i : (i - 1 + items.length) % items.length))
      } else if (e.key === 'Tab') {
        const root = dialogRef.current
        if (!root) return
        const focusables = root.querySelectorAll<HTMLElement>('button:not([disabled])')
        if (focusables.length === 0) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, items.length])

  return (
    <>
      <PageHero
        image="hero-gallery"
        kicker="Gallery"
        title={
          <>
            Postcards from
            <br />
            a slower world.
          </>
        }
        subtitle="Light on the lagoon, a table laid under the palms, the first stretch of morning. A glimpse of life on the island — and of the feeling we hope to leave you with."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]}
      />

      {/* Filters */}
      <section className="border-b border-charcoal/10 bg-ivory">
        <div className="container-x flex flex-col gap-5 py-7 md:flex-row md:items-center md:justify-between md:py-9">
          <div role="group" aria-label="Filter gallery by theme" className="flex flex-wrap gap-2">
            {galleryCategories.map((c) => (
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
            {items.length} {items.length === 1 ? 'image' : 'images'}
            {category !== 'All' ? ` · ${category}` : ''}
          </p>
        </div>
      </section>

      {/* Masonry */}
      <section className="section bg-ivory !pt-12 md:!pt-16">
        <div className="container-x">
          <div className="masonry">
            {items.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={(e) => {
                  triggerRef.current = e.currentTarget
                  setActiveIndex(i)
                }}
                className="group relative block w-full overflow-hidden bg-forest-deep text-left"
                aria-label={`Open larger image: ${item.title}`}
                data-reveal="up"
              >
                <div className={['overflow-hidden', aspectFor(item.span)].join(' ')}>
                  <img
                    src={img(item.image)}
                    alt={imgAlt(item.image)}
                    loading="lazy"
                    className="img-cover img-zoom"
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(18,21,19,0.78)_100%)] opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 text-ivory md:p-5">
                  <div>
                    <p className="text-[0.56rem] font-medium uppercase tracking-[0.24em] text-champagne">
                      {item.category}
                    </p>
                    <p className="mt-1 font-serif text-[1.3rem] font-medium leading-tight text-ivory md:text-[1.5rem]">
                      {item.title}
                    </p>
                  </div>
                  <span className="mb-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ivory/40 bg-forest-deep/30 text-ivory opacity-0 backdrop-blur-sm transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <span className="font-serif text-lg leading-none" aria-hidden="true">+</span>
                  </span>
                </div>
              </button>
            ))}
          </div>

          <p className="mt-6 text-[0.72rem] italic leading-relaxed text-charcoal/45">
            All photographs are illustrative stock imagery sourced from Pexels under the Pexels License, showing
            tropical settings that represent the fictional SOLÉRA island.
          </p>
        </div>
      </section>

      {/* Lightbox */}
      {isOpen && active && activeIndex !== null && createPortal(
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery image: ${active.title}`}
          className="fixed inset-0 z-[90] flex flex-col bg-ink/95 text-ivory backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) close()
          }}
        >
          <div className="flex shrink-0 items-center justify-between gap-4 px-5 py-4 md:px-8 md:py-5">
            <p className="text-[0.66rem] font-medium uppercase tracking-[0.24em] text-ivory/60">
              {active.category}
              <span className="mx-3 text-ivory/25">/</span>
              <span className="text-ivory">
                {String(activeIndex + 1).padStart(2, '0')} of {String(items.length).padStart(2, '0')}
              </span>
            </p>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={close}
              className="inline-flex h-11 w-11 items-center justify-center border border-ivory/30 text-ivory transition-colors hover:bg-ivory hover:text-forest"
              aria-label="Close gallery viewer"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-2 sm:px-16 md:px-24">
            <button
              type="button"
              onClick={prev}
              className="absolute left-3 z-10 inline-flex h-11 w-11 items-center justify-center border border-ivory/25 bg-ink/40 text-ivory transition-colors hover:bg-ivory hover:text-forest sm:left-6 md:left-10"
              aria-label="Previous image"
            >
              <ChevronLeft size={22} aria-hidden="true" />
            </button>

            <img
              key={active.id}
              src={img(active.image)}
              alt={imgAlt(active.image)}
              className="max-h-full max-w-full object-contain shadow-2xl"
            />

            <button
              type="button"
              onClick={next}
              className="absolute right-3 z-10 inline-flex h-11 w-11 items-center justify-center border border-ivory/25 bg-ink/40 text-ivory transition-colors hover:bg-ivory hover:text-forest sm:right-6 md:right-10"
              aria-label="Next image"
            >
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          </div>

          <div className="shrink-0 px-5 py-5 text-center md:px-8 md:py-6" aria-live="polite">
            <h2 className="font-serif text-[1.6rem] font-medium leading-tight text-ivory md:text-[2rem]">
              {active.title}
            </h2>
            <p className="mx-auto mt-1.5 max-w-xl text-[0.86rem] font-light leading-relaxed text-ivory/60">
              {active.caption}
            </p>
            <p className="mt-2 text-[0.6rem] uppercase tracking-[0.24em] text-ivory/35">
              Use arrow keys to browse · Esc to close
            </p>
          </div>
        </div>,
        document.body,
      )}

      <CtaBand
        eyebrow="See it for yourself"
        title="The best frames are the ones you make."
        text="A quiet morning, a long lunch, a swim at golden hour. Come and fill your own gallery on the island."
      />
    </>
  )
}
