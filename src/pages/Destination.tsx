import React from 'react'

export default function Destination() {
  return (
    <main className="min-h-screen bg-white ivory font-serif">
      <section className="py-24 destination-intro">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-8">Destination</h2>
          <p className="text-lg text-charcoal/70 mb-8">The Maldives: a chain of coral islands renowned for their breathtaking beauty and tranquil waters.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-2xl font-bold text-charcoal">Island Location</h3>
              <p className="text-charcoal/70 mt-2">SOLÉRA is situated on a fictional private island atoll in the North Malé Atoll, offering the perfect balance of seclusion and accessibility.</p>
              <p className="text-charcoal/70">Please note: Island location and specific coordinates are conceptually fictional.</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-charcoal">Marine Environment</h3>
              <p className="text-charcoal/70 mt-2">Surrounded by vibrant coral reefs and crystal-clear lagoons, our island home hosts some of the world's most diverse marine ecosystems.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 weather-info">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-8">Weather &amp; Seasonal Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 border rounded-2xl border-charcoal/10">
              <p className="text-3xl font-bold text-forest">Dry Season</p>
              <p className="text-charcoal/70 mt-2">November - April</p>
              <p className="text-charcoal/60">Ideal weather with minimal rainfall</p>
            </div>
            <div className="p-6 border rounded-2xl border-charcoal/10">
              <p className="text-3xl font-bold text-forest">Wet Season</p>
              <p className="text-charcoal/70 mt-2">May - October</p>
              <p className="text-charcoal/60">Occasional showers, lush landscapes</p>
            </div>
            <div className="p-6 border rounded-2xl border-charcoal/10">
              <p className="text-3xl font-bold text-forest">Average Temperature</p>
              <p className="text-charcoal/70 mt-2">28-31°C year-round</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 arrival-experience">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-8">Arrival Experience</h2>
          <p className="text-lg text-charcoal/70 mb-8">The journey to SOLÉRA is as exclusive as the resort itself.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 border rounded-2xl border-charcoal/10">
              <h3 className="text-xl font-medium text-charcoal">Seaplane Transfer</h3>
              <p className="text-charcoal/70 mt-2">Scenic 30-minute flight from Velana International Airport.</p>
              <p className="text-charcoal/60">Spectacular aerial views of the atoll.</p>
            </div>
            <div className="p-6 border rounded-2xl border-charcoal/10">
              <h3 className="text-xl font-medium text-charcoal">Private Boat</h3>
              <p className="text-charcoal/70 mt-2">For guests staying on more remote islands.</p>
              <p className="text-charcoal/60">Direct transfer from the mainland.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}