import React from 'react'

export default function Wellness() {
  return (
    <main className="min-h-screen bg-white ivory font-serif">
      <section className="py-24 wellness-intro">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-8">Wellness &amp; Spa</h2>
          <p className="text-lg text-charcoal/70 mb-8">Restore balance and revitalize your mind, body, and spirit in our serene sanctuary.</p>
          <p className="text-charcoal/60 text-center max-w-2xl mx-auto">A holistic approach to well-being, where ancient traditions meet modern luxury.</p>
        </div>
      </section>

      <section className="py-24 wellness-facilities">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 border rounded-2xl border-charcoal/10 hover:border-charcoal/20 transition-colors">
              <h3 className="text-xl font-medium text-charcoal">Spa Treatment Rooms</h3>
              <p className="text-charcoal/70 mt-3">Six overwater and land-based treatment rooms, each designed for ultimate relaxation with ocean views.</p>
            </div>
            <div className="p-6 border rounded-2xl border-charcoal/10 hover:border-charcoal/20 transition-colors">
              <h3 className="text-xl font-medium text-charcoal">Signature Treatments</h3>
              <p className="text-charcoal/70 mt-3">Indigenous ingredient-based therapies using locally sourced coconut, sea salt, and tropical botanicals.</p>
            </div>
            <div className="p-6 border rounded-2xl border-charcoal/10 hover:border-charcoal/20 transition-colors">
              <h3 className="text-xl font-medium text-charcoal">Yoga &amp; Meditation</h3>
              <p className="text-charcoal/70 mt-3">Daily sunrise yoga sessions and guided meditation with certified instructors.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 wellness-programmes">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-8">Wellness Programmes</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="p-6 border rounded-2xl border-charcoal/10 hover:border-charcoal/20 transition-colors">
              <h3 className="text-xl font-medium text-charcoal">Detox Retreat</h3>
              <p className="text-charcoal/70 mt-2">7-day programme combining cleansing diets, spa treatments, and fitness activities.</p>
            </div>
            <div className="p-6 border rounded-2xl border-charcoal/10 hover:border-charcoal/20 transition-colors">
              <h3 className="text-xl font-medium text-charcoal">Stress Reduction</h3>
              <p className="text-charcoal/70 mt-2">5-day programme with mindfulness coaching, massage therapy, and wellness workshops.</p>
            </div>
            <div className="p-6 border rounded-2xl border-charcoal/10 hover:border-charcoal/20 transition-colors">
              <h3 className="text-xl font-medium text-charcoal">Sleep Enhancement</h3>
              <p className="text-charcoal/70 mt-2">3-night programme focusing on sleep hygiene, relaxation techniques, and sleep environment optimization.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}