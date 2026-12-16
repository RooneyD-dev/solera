import React from 'react'

export default function Dining() {
  return (
    <main className="min-h-screen bg-white ivory font-serif">
      <section className="py-24 dining-overview">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-8">Dining</h2>
          <p className="text-lg text-charcoal/70 mb-8">Culinary journeys inspired by the ocean and island terroir.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="p-6 border rounded-2xl border-charcoal/10 hover:border-charcoal/20 transition-colors">
              <h3 className="text-xl font-medium text-charcoal">AUREL - Signature Fine Dining</h3>
              <p className="text-charcoal/70 mt-3">An elevated dining experience featuring contemporary international cuisine with Maldivian influences, set against panoramic ocean views.</p>
            </div>
            <div className="p-6 border rounded-2xl border-charcoal/10 hover:border-charcoal/20 transition-colors">
              <h3 className="text-xl font-medium text-charcoal">TIDE - Oceanfront Dining</h3>
              <p className="text-charcoal/70 mt-3">Casual oceanfront restaurant serving freshly caught seafood and grill specialties, with your toes in the sand.</p>
            </div>
            <div className="p-6 border rounded-2xl border-charcoal/10 hover:border-charcoal/20 transition-colors">
              <h3 className="text-xl font-medium text-charcoal">THE PALM - Island Dining</h3>
              <p className="text-charcoal/70 mt-3">Relaxed casual dining under the palms, offering international favorites and children's menus in a casual setting.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 dining-hours">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-8">Dining Hours</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 border rounded-2xl border-charcoal/10">
              <p className="text-5xl font-bold text-forest">AUREL</p>
              <p className="text-charcoal/70">19:00 - 22:00</p>
              <p className="text-charcoal/60 mt-2">Reservation required</p>
            </div>
            <div className="p-6 border rounded-2xl border-charcoal/10">
              <p className="text-5xl font-bold text-forest">TIDE</p>
              <p className="text-charcoal/70">12:00 - 23:00</p>
              <p className="text-charcoal/60 mt-2">Walk-ins welcome</p>
            </div>
            <div className="p-6 border rounded-2xl border-charcoal/10">
              <p className="text-5xl font-bold text-forest">THE PALM</p>
              <p className="text-charcoal/70">11:00 - 23:00</p>
              <p className="text-charcoal/60 mt-2">Family-friendly</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}