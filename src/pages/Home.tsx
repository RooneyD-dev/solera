import React, { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  useEffect(() => {
    // Hero headline entrance animation
    const tl = gsap.timeline({
      defaults: { duration: 1, ease: "power2.out" }
    })
    
    tl.from('.hero-title', { 
      y: -50, 
      opacity: 0 
    })
    .from('.hero-subtitle', { 
      y: 30, 
      opacity: 0, 
      delay: 0.2 
    })
    .from('.btn-primary', { 
      y: 20, 
      opacity: 0, 
      delay: 0.4 
    })
    .from('.btn-outline', { 
      y: 20, 
      opacity: 0, 
      delay: 0.5 
    })

    // Staggered navigation entrance
    gsap.from('nav a', {
      y: -20,
      opacity: 0,
      stagger: 0.15,
      delay: 0.8,
      scroll: {
        trigger: 'nav',
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play reverse play reverse'
      }
    })

    // Parallax effect on hero background
    const parallax = gsap.to('.hero', {
      y: '-20%',
      ease: "none",
      scrub: 0.5
    })

    return () => {
      ScrollTrigger.kill()
    }
  }, [])

  return (
    <main className="min-h-screen bg-white ivory font-serif">
      <section className="hero min-h-[60vh] relative overflow-hidden">
        <div className="absolute inset-0">
          {/* Hero background will be added via CSS background-image */}
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 py-16 text-center">
          <h1 className="hero-title text-5xl md:text-6xl lg:text-7xl font-bold text-charcoal leading-tight mb-6">
            SOLÉRA
          </h1>
          <p className="hero-subtitle text-2xl md:text-3xl text-ocean-slate mb-12 max-w-2xl mx-auto">
            A world apart. Entirely yours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#accommodation" className="btn btn-primary px-8 py-4 text-lg font-medium">
              Explore Villas
            </a>
            <a href="#experiences" className="btn btn-outline px-8 py-4 text-lg font-medium">
              Discover Experiences
            </a>
          </div>
        </div>
      </section>

      <section className="py-24 brand-intro">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-8">Private Island Luxury</h2>
          <p className="text-lg text-ocean-slate mb-6">
            Experience the pinnacle of understated sophistication on a pristine private island in the Maldives. SOLÉRA offers an escape from the ordinary, where every detail is designed for those who appreciate the finer things in life.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 border rounded-lg border-charcoal/10 hover:border-charcoal/20 transition-colors">
              <svg className="w-5 h-5 text-forest mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2v-6a2 2 0 00-2-2h2a2 2 0 002-2v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6zM9 8v6h12V8H9zM5 19a2 2 0 00-2 2h2a2 2 0 002 2v6a2 2 0 002 2h4a2 2 0 002 2v-6a2 2 0 00-2-2H5a2 2 0 00-2-2v6zM5 5a2 2 0 00-2 2h4a2 2 0 002 2v6a2 2 0 002 2h4a2 2 0 002 2v4a2 2 0 002 2h4a2 2 0 002 2v4a2 2 0 002 2h4a2 2 0 002 2v4a2 2 0 002-2h-4a2 2 0 00-2-2v-6a2 2 0 00-2-2H5a2 2 0 00-2-2v-4a2 2 0 00-2-2v-6a2 2 0 00-2-2"/></svg>
              <h3 className="font-medium text-charcoal">Architectural Elegance</h3>
            </div>
            <div className="p-4 border rounded-lg border-charcoal/10 hover:border-charcoal/20 transition-colors">
              <svg className="w-5 h-5 text-forest mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002 2v6a2 2 0 002 2h4a2 2 0 002-2v-6a2 2 0 00-2-2H5a2 2 0 00-2-2v-6zM9 8v6h12V8H9zM5 19a2 2 0 00-2 2h2a2 2 0 002 2v6a2 2 0 002 2h4a2 2 0 002 2v6a2 2 0 002 2h4a2 2 0 002 2v4a2 2 0 002 2h4a2 2 0 002 2v4a2 2 0 002 2h4a2 2 0 002 2v4a2 2 0 002-2h-4a2 2 0 00-2-2v-6a2 2 0 00-2-2H5a2 2 0 00-2-2v-4a2 2 0 00-2-2v-6a2 2 0 00-2-2"/></svg>
              <h3 className="font-medium text-charcoal">Exceptional Hospitality</h3>
            </div>
            <div className="p-4 border rounded-lg border-charcoal/10 hover:border-charcoal/20 transition-colors">
              <svg className="w-5 h-5 text-forest mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0zM12 8V7m0 8h8m0 0v8m-8-8h8m0 0v-8m0 0H8m0 0h8m0 0V7a2 2 0 012-2h2a2 2 0 012 2v6a2 2 0 01-2 2h-2a2 2 0 01-2-2V7a2 2 0 01-2-2z"/></svg>
              <h3 className="font-medium text-charcoal">Personalised Experiences</h3>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 island-overview">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">Island Overview</h2>
          <p className="text-lg text-charcoal/70 mb-8">A sanctuary of natural beauty and architectural grace.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 border rounded-2xl border-charcoal/10 hover:border-charcoal/20 transition-colors">
              <h3 className="text-2xl font-bold text-charcoal">5.2 km²</h3>
              <p className="text-charcoal/70 mt-2">Private Island Area</p>
            </div>
            <div className="p-6 border rounded-2xl border-charcoal/10 hover:border-charcoal/20 transition-colors">
              <h3 className="text-2xl font-bold text-charcoal">7</h3>
              <p className="text-charcoal/70 mt-2">Villas &amp; Suites</p>
            </div>
            <div className="p-6 border rounded-2xl border-charcoal/10 hover:border-charcoal/20 transition-colors">
              <h3 className="text-2xl font-bold text-charcoal">2 km</h3>
              <p className="text-charcoal/70 mt-2">Coral Reef Fringe</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 cta-wrapper">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-charcoal mb-4">Start Your Journey</h2>
          <p className="text-ocean-slate mb-8">Enquire about availability and begin planning your exclusive escape.</p>
          <a href="/reservations" className="btn btn-primary px-8 py-4 text-lg font-medium">Make an Enquiry</a>
        </div>
      </section>
    </main>
  )
}