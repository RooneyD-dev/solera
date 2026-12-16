import React from 'react'
import accommodations from '../data/accommodations.json'

const AccommodationDetail = ({ params }: { params: { slug: string } }) => {
  const accommodation = accommodations.find((acc) => acc.slug === params.slug)
  
  if (!accommodation) {
    return <div className="min-h-screen bg-white ivory font-serif"><p className="text-2xl text-charcoal/70">Accommodation not found</p></div>
  }

  const { startingPrice = '850' } = accommodation

  return (
    <main className="min-h-screen bg-white ivory font-serif">
      <section className="py-24 accommodation-hero">
        <div className="max-w-7xl mx-auto px-4">
          <div className="relative h-80 mb-8">
            <img 
              src={accommodation.image} 
              alt={accommodation.name} 
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-4 bg-charcoal/70 opacity-0 group-hover:opacity-100 transition-opacity p-6">
              <h2 className="text-4xl font-bold text-white">{accommodation.name}</h2>
              <p className="text-charcoal/200 text-sm mt-2">{accommodation.capacity} guests · {accommodation.bedrooms} bedrooms · {accommodation.area}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-charcoal mb-6">Description</h3>
              <p className="text-charcoal/70 mb-4">{accommodation.shortDescription}</p>
              <ul className="list-disc pl-5 text-charcoal/70 space-y-2">
                <li>Private plunge pool (where applicable)</li>
                <li>Direct ocean or lagoon access</li>
                <li>Expansive indoor-outdoor living spaces</li>
                <li>Premium furnishings and materials</li>
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-charcoal mb-6">Features &amp; Amenities</h3>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <span className="text-charcoal/60 text-xs block">Private Pool</span>
                <span className="text-charcoal/60 text-xs block">Ocean Access</span>
                <span className="text-charcoal/60 text-xs block">Outdoor Deck</span>
                <span className="text-charcoal/60 text-xs block">Butler Service</span>
                <span className="text-charcoal/60 text-xs block">Wi-Fi</span>
                <span className="text-charcoal/60 text-xs block">24H Concierge</span>
              </div>
              <p className="text-charcoal/70 text-sm">All villas include premium toiletries, minibar, and personalized stationery.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 pricing">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="text-3xl font-bold text-charcoal mb-6">Sample Nightly Rate</h3>
          <p className="text-5xl font-bold text-forest">${startingPrice}/night</p>
          <p className="text-charcoal/70">Rates vary by season and villa configuration. Please enquire for exact pricing.</p>
          <a href="/reservations" className="btn btn-primary mt-6">Check Availability</a>
        </div>
      </section>

      <section className="py-24 related-accommodation">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="text-3xl font-bold text-charcoal mb-6">Related Accommodation</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {accommodations
              .filter((acc) => acc.slug !== params.slug)
              .slice(0, 3)
              .map((acc) => (
                <div 
                  key={acc.slug}
                  className="bg-white rounded-2xl overflow-hidden hover:shadow-md transition-shadow"
                >
                  <div className="relative h-48">
                    <img 
                      src={acc.image} 
                      alt={acc.name} 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-0 left-0 right-2 bg-charcoal/70 opacity-0 group-hover:opacity-100 transition-opacity p-4">
                      <h3 className="text-lg font-medium text-white">{acc.name}</h3>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-charcoal mb-2">{acc.name}</h3>
                    <p className="text-charcoal/70 text-sm">{acc.capacity} guests</p>
                    <a href={`/accommodation/${acc.slug}`} className="text-forest font-medium hover:underline">Explore</a>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export default AccommodationDetail