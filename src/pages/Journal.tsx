import React from 'react'

export default function Journal() {
  return (
    <main className="min-h-screen bg-white ivory font-serif">
      <section className="py-24 journal-intro">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-8">Journal</h2>
          <p className="text-lg text-charcoal/70 mb-8">Thoughts, stories, and insights from the island.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article className="group">
              <h3 className="text-2xl font-bold text-charcoal hover:text-forest transition-colors mb-3">
                The Art of Slow Living
              </h3>
              <p className="text-charcoal/70 text-sm mb-4">
                By SOLÉRA Editorial Team
              </p>
              <p className="text-charcoal/70 text-sm">
                In a world that never stops, finding moments of stillness is becoming a rare luxury...
              </p>
            </article>
            <article className="group">
              <h3 className="text-2xl font-bold text-charcoal hover:text-forest transition-colors mb-3">
                Architecture of the Sea
              </h3>
              <p className="text-charcoal/70 text-sm mb-4">
                By SOLÉRA Design Collective
              </p>
              <p className="text-charcoal/70 text-sm">
                How architecture can coexist with, rather than conquer, the natural environment...
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="py-24 journal-archive">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-8">Archive</h2>
          <p className="text-lg text-charcoal/70 mb-12">All articles</p>
          
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            <article className="group border-b pb-4 mb-4">
              <h3 className="text-base font-medium text-charcoal hover:text-forest transition-colors">Island Living</h3>
              <p className="text-charcoal/70 text-xs">Jan 2026</p>
            </article>
            <article className="group border-b pb-4 mb-4">
              <h3 className="text-base font-medium text-charcoal hover:text-forest transition-colors">Travel</h3>
              <p className="text-charcoal/70 text-xs">Jan 2026</p>
            </article>
            <article className="group border-b pb-4 mb-4">
              <h3 className="text-base font-medium text-charcoal hover:text-forest transition-colors">Wellness</h3>
              <p className="text-charcoal/70 text-xs">Jan 2026</p>
            </article>
            <article className="group border-b pb-4 mb-4">
              <h3 className="text-base font-medium text-charcoal hover:text-forest transition-colors">Architecture</h3>
              <p className="text-charcoal/70 text-xs">Jan 2026</p>
            </article>
            <article className="group border-b pb-4 mb-4">
              <h3 className="text-base font-medium text-charcoal hover:text-forest transition-colors">Dining</h3>
              <p className="text-charcoal/70 text-xs">Jan 2026</p>
            </article>
            <article className="group border-b pb-4 mb-4">
              <h3 className="text-base font-medium text-charcoal hover:text-forest transition-colors">Ocean Experiences</h3>
              <p className="text-charcoal/70 text-xs">Jan 2026</p>
            </article>
          </div>
        </div>
      </section>
    </main>
  )
}