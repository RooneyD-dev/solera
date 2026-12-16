import React from 'react'
import accommodations from '../data/accommodations.json'

export default function Accommodation() {
  return (
    <main className="min-h-screen bg-white ivory font-serif">
      <section className="py-24 accommodation-filter">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-8">Villas &amp; Suites</h2>
          <p className="text-lg text-charcoal/70 mb-12">Discover your private sanctuary among our collection of exclusive accommodations.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
            <button className="filter-btn px-4 py-2 text-sm font-medium text-forest border border-forest/30 rounded-full hover:border-forest/50 transition-colors">
              All
            </button>
            <button className="filter-btn px-4 py-2 text-sm font-medium text-forest/30 rounded-full bg-forest/5 hover:bg-forest/10 text-forest transition-colors">
              Ocean Residence
            </button>
            <button className="filter-btn px-4 py-2 text-sm font-medium text-forest/30 rounded-full bg-forest/5 hover:bg-forest/10 text-forest transition-colors">
              Beach Villa
            </button>
          </div>
        </div>
      </section>

      <section className="py-24 accommodation-grid">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {accommodations.map((acc) => (
              <div key={acc.slug} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="relative h-64">
                  <img 
                    src={acc.image} 
                    alt={acc.name} 
                    className="w-full h-full object-cover group-hover:opacity-90 transition-opacity"
                  />
                  <div className="absolute bottom-0 left-0 right-2 bg-charcoal/70 opacity-0 group-hover:opacity-100 transition-opacity p-4">
                    <h3 className="text-lg font-medium text-white">{acc.name}</h3>
                    <p className="text-sm text-white/70 mt-1">{acc.capacity}</p>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-charcoal mb-2">{acc.name}</h3>
                  <p className="text-charcoal/70 text-sm mb-4">{acc.shortDescription}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-forest font-medium">{acc.bedrooms} Bedrooms</span>
                      <span className="text-charcoal/60 text-xs">·</span>
                      <span className="text-charcoal/60 text-xs">{acc.area}</span>
                    </div>
                    <a href={`/accommodation/${acc.slug}`} className="text-forest font-medium hover:underline">Explore</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}