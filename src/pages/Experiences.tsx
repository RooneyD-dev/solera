import React from 'react'

export default function Experiences() {
  return (
    <main className="min-h-screen bg-white ivory font-serif">
      <section className="py-24 experiences-intro">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-8">Experiences</h2>
          <p className="text-lg text-charcoal/70 mb-12">Curated experiences designed to connect you with the beauty and culture of the Maldives.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 border rounded-2xl border-charcoal/10 hover:border-charcoal/20 transition-colors cursor-pointer hover:shadow-md transition-shadow">
              <div className="relative h-48 mb-4">
                <div className="absolute inset-0 bg-charcoal/20"></div>
                <img 
                  src="/images/experiences/yacht.jpg" 
                  alt="Private Yacht Excursion" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-medium text-charcoal">Private Yacht Excursions</h3>
              <p className="text-charcoal/70 text-sm mt-2">Set sail on a private catamaran to explore the atoll, enjoy sunset cruises, and discover secluded sandbanks.</p>
            </div>
            <div className="p-6 border rounded-2xl border-charcoal/10 hover:border-charcoal/20 transition-colors cursor-pointer hover:shadow-md transition-shadow">
              <div className="relative h-48 mb-4">
                <div className="absolute inset-0 bg-charcoal/20"></div>
                <img 
                  src="/images/experiences/diving.jpg" 
                  alt="Scuba Diving" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-medium text-charcoal">Scuba Diving</h3>
              <p className="text-charcoal/70 text-sm mt-2">Explore vibrant coral reefs and encounter marine life with our certified PADI instructors.</p>
            </div>
            <div className="p-6 border rounded-2xl border-charcoal/10 hover:border-charcoal/20 transition-colors cursor-pointer hover:shadow-md transition-shadow">
              <div className="relative h-48 mb-4">
                <div className="absolute inset-0 bg-charcoal/20"></div>
                <img 
                  src="/images/experiences/sunset.jpg" 
                  alt="Sunset Cruise" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-medium text-charcoal">Sunset Cruises</h3>
              <p className="text-charcoal/70 text-sm mt-2">Romantic cruises with champagne and canapés as the sun dips below the horizon.</p>
            </div>
            <div className="p-6 border rounded-2xl border-charcoal/10 hover:border-charcoal/20 transition-colors cursor-pointer hover:shadow-md transition-shadow">
              <div className="relative h-48 mb-4">
                <div className="absolute inset-0 bg-charcoal/20"></div>
                <img 
                  src="/images/experiences/island.jpg" 
                  alt="Island Exploration" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-medium text-charcoal">Island Exploration</h3>
              <p className="text-charcoal/70 text-sm mt-2">Guided walks through native vegetation, visits to local villages, and discovery of hidden coves.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 water-sports">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-8">Water Sports</h2>
          <p className="text-lg text-charcoal/70 mb-6">Adventure and activity on the crystal-clear lagoon.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border rounded-lg border-charcoal/10 hover:border-charcoal/20 transition-colors text-center">
              <svg className="w-6 h-6 mx-auto text-forest mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6zM9 8v6h12V8H9zM5 19a2 2 0 00-2 2h2a2 2 0 002 2v6a2 2 0 002 2h4a2 2 0 002-2v-6a2 2 0 00-2-2H5a2 2 0 00-2-2v6zM5 5a2 2 0 00-2 2h4a2 2 0 002 2v6a2 2 0 002 2h4a2 2 0 002 2v4a2 2 0 002 2h4a2 2 0 002 2v4a2 2 0 002-2h-4a2 2 0 00-2-2v-6a2 2 0 00-2-2H5a2 2 0 00-2-2v-4a2 2 0 00-2-2v-6a2 2 0 00-2-2"/></svg>
              <p className="text-forest font-medium">Kayaking</p>
              <p className="text-charcoal/70 text-xs">Lagoon paddling</p>
            </div>
            <div className="p-4 border rounded-lg border-charcoal/10 hover:border-charcoal/20 transition-colors text-center">
              <svg className="w-6 h-6 mx-auto text-forest mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/></svg>
              <p className="text-forest font-medium">Paddleboarding</p>
              <p className="text-charcoal/70 text-xs">Lagoon cruising</p>
            </div>
            <div className="p-4 border rounded-lg border-charcoal/10 hover:border-charcoal/20 transition-colors text-center">
              <svg className="w-6 h-6 mx-auto text-forest mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h1v4h1m-1-4h1v4h1m4 0v12h6v-12h6m-3 3h12a2 2 0 01-2 2h-6.01m-1.41 1.41L16 16l-4.59 4.59m4.59-4.59L14 14m-4.59 4.59L9.59 9.59m4.59-4.59L13 13"/></svg>
              <p className="text-forest font-medium">Wind surfing</p>
              <p className="text-charcoal/70 text-xs">When conditions permit</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}