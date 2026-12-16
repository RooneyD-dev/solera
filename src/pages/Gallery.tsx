import React from 'react'

const galleryItems = [
  { id: 1, category: 'Architecture', title: 'Main Villa', url: '/images/gallery/architecture-1.jpg' },
  { id: 2, category: 'Architecture', title: 'Great Hall', url: '/images/gallery/architecture-2.jpg' },
  { id: 3, category: 'Villas', title: 'Overwater Suite', url: '/images/gallery/villas-1.jpg' },
  { id: 4, category: 'Villas', title: 'Beach Villa', url: '/images/gallery/villas-2.jpg' },
  { id: 5, category: 'Ocean', title: 'Lagoon View', url: '/images/gallery/ocean-1.jpg' },
  { id: 6, category: 'Ocean', title: 'Sunset', url: '/images/gallery/ocean-2.jpg' },
  { id: 7, category: 'Dining', title: 'AUREL Interior', url: '/images/gallery/dining-1.jpg' },
  { id: 8, category: 'Dining', title: 'TIDE Deck', url: '/images/gallery/dining-2.jpg' },
  { id: 9, category: 'Wellness', title: 'Spa Suite', url: '/images/gallery/wellness-1.jpg' },
  { id: 10, category: 'Wellness', title: 'Yoga Deck', url: '/images/gallery/wellness-2.jpg' },
  { id: 11, category: 'Experiences', title: 'Yacht Excursion', url: '/images/gallery/experiences-1.jpg' },
  { id: 12, category: 'Experiences', title: 'Snorkelling', url: '/images/gallery/experiences-2.jpg' },
  { id: 13, category: 'Island Life', title: 'Sunset Walk', url: '/images/gallery/islandlife-1.jpg' },
  { id: 14, category: 'Island Life', title: 'Palm Grove', url: '/images/gallery/islandlife-2.jpg' },
]

export default function Gallery() {
  const [category, setCategory] = React.useState('All')

  return (
    <main className="min-h-screen bg-white ivory font-serif">
      <section className="py-24 gallery-filter">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-8">Gallery</h2>
          <p className="text-lg text-charcoal/70 mb-12">A curated collection of SOLÉRA moments.</p>
          
          <div className="flex flex-wrap justify-center gap-2">
            <button 
              className={`filter-btn ${category === 'All' ? 'bg-forest/10 text-forest' : 'text-forest/30'} px-4 py-2 rounded-full transition-colors`}
              onClick={() => setCategory('All')}
            >
              All
            </button>
            {['Architecture', 'Villas', 'Ocean', 'Dining', 'Wellness', 'Experiences', 'Island Life'].map((cat) => (
              <button
                key={cat}
                className={`filter-btn ${category === cat ? 'bg-forest/10 text-forest' : 'text-forest/30 px-4 py-2 rounded-full transition-colors'}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 gallery-grid">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryItems
              .filter((item) => category === 'All' || item.category === category)
              .map((item) => (
                <div
                  key={item.id}
                  className="group bg-white rounded-2xl overflow-hidden hover:shadow-md transition-shadow"
                >
                  <img
                    src={item.url}
                    alt={item.title}
                    className="w-full h-64 object-cover group-hover:opacity-90 transition-opacity"
                  />
                  <div className="absolute bottom-0 left-0 right-2 bg-charcoal/70 opacity-0 group-hover:opacity-100 transition-opacity p-4">
                    <h3 className="text-lg font-medium text-white">{item.title}</h3>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>
    </main>
  )
}