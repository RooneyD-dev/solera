import React from 'react'

export default function Resort() {
  return (
    <main className="min-h-screen bg-white ivory font-serif">
      <section className="py-24 resort-overview">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">Our Resort</h2>
          <p className="text-lg text-charcoal/70 mb-8">A sanctuary of natural beauty and architectural grace.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-2xl font-bold text-charcoal">Philosophy</h3>
              <p className="text-charcoal/70 mb-4">SOLÉRA's architecture harmonizes with the natural environment, using local materials and traditional craftsmanship to create spaces that feel both timeless and contemporary.</p>
              <p className="text-charcoal/70">Our philosophy is rooted in quiet luxury - where the focus is on the quality of experience rather than the quantity of amenities.</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-charcoal">Sustainability</h3>
              <p className="text-charcoal/70 mb-4">We are committed to protecting the fragile Maldives ecosystem. From solar energy systems to responsible waste management, every operation is designed with environmental stewardship.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 island-features">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">Signature Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 border rounded-2xl border-charcoal/10 hover:border-charcoal/20 transition-colors">
              <h3 className="text-xl font-medium text-charcoal">Overwater Villas</h3>
              <p className="text-charcoal/70 mt-2">Perched above crystal-clear waters, offering direct ocean access.</p>
            </div>
            <div className="p-6 border rounded-2xl border-charcoal/10 hover:border-charcoal/20 transition-colors">
              <h3 className="text-xl font-medium text-charcoal">Beach Villas</h3>
              <p className="text-charcoal/70 mt-2">Secluded villas steps from powder-soft sand.</p>
            </div>
            <div className="p-6 border rounded-2xl border-charcoal/10 hover:border-charcoal/20 transition-colors">
              <h3 className="text-xl font-medium text-charcoal">Infinity Pools</h3>
              <p className="text-charcoal/70 mt-2">Edge pools that appear to merge with the horizon.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}