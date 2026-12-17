export const galleryCategories = [
  'All',
  'Architecture',
  'Villas',
  'Ocean',
  'Dining',
  'Wellness',
  'Experiences',
  'Island Life',
] as const

export type GalleryCategory = (typeof galleryCategories)[number]

export type GalleryItem = {
  id: string
  image: string
  category: Exclude<GalleryCategory, 'All'>
  title: string
  caption: string
  span?: 'tall' | 'wide' | 'normal'
}

export const galleryItems: GalleryItem[] = [
  { id: 'g01', image: 'hero-resort', category: 'Architecture', title: 'The island from above', caption: 'Aerial view of the resort and its encircling lagoon.', span: 'wide' },
  { id: 'g02', image: 'journal-architecture', category: 'Architecture', title: 'Lagoon pavilion', caption: 'Overwater pavilions arranged along the jetty curve.' },
  { id: 'g03', image: 'island-overview', category: 'Architecture', title: 'Garden villas', caption: 'Villas tucked quietly among the palms.' },
  { id: 'g04', image: 'hero-accommodation', category: 'Architecture', title: 'The overwater arc', caption: 'Villas suspended above the turquoise shallows.', span: 'tall' },

  { id: 'g05', image: 'villa-ocean-1', category: 'Villas', title: 'Ocean Residence', caption: 'The infinity pool at the ocean edge.', span: 'tall' },
  { id: 'g06', image: 'villa-beach-1', category: 'Villas', title: 'Beach Villa', caption: 'Pale timber and a private pool beside the sand.' },
  { id: 'g07', image: 'villa-overwater-1', category: 'Villas', title: 'Overwater Sanctuary', caption: 'A sanctuary above clear water.' },
  { id: 'g08', image: 'villa-sunset-1', category: 'Villas', title: 'Sunset Pool Villa', caption: 'Built for the last light of the day.', span: 'wide' },
  { id: 'g09', image: 'villa-island-3', category: 'Villas', title: 'Island Residence', caption: 'Living pavilions set in tropical gardens.' },

  { id: 'g10', image: 'hero-destination', category: 'Ocean', title: 'Atoll light', caption: 'Turquoise shallows fading to open ocean.' },
  { id: 'g11', image: 'journal-reef', category: 'Ocean', title: 'Coral garden', caption: 'Reef fish weaving through branching coral.', span: 'tall' },
  { id: 'g12', image: 'hero-gallery', category: 'Ocean', title: 'Overwater blues', caption: 'Every shade of blue, at midday.' },
  { id: 'g13', image: 'explorer-base', category: 'Ocean', title: 'The island in the sea', caption: 'A single ring of coral and sand.' },

  { id: 'g14', image: 'dining-aurel-2', category: 'Dining', title: 'AUREL dining room', caption: 'Warm timber, woven light and the lagoon beyond.' },
  { id: 'g15', image: 'dining-aurel-1', category: 'Dining', title: 'From the sea', caption: 'A plated dish from the tasting menu.' },
  { id: 'g16', image: 'dining-tide-1', category: 'Dining', title: 'TIDE terrace', caption: 'Open-air tables on the western beach.' },
  { id: 'g17', image: 'dining-palm-1', category: 'Dining', title: 'THE PALM', caption: 'Lunch beneath the shade of the grove.', span: 'wide' },

  { id: 'g18', image: 'wellness-spa-2', category: 'Wellness', title: 'Spa pavilion', caption: 'A calming treatment room overlooking the water.' },
  { id: 'g19', image: 'wellness-yoga-1', category: 'Wellness', title: 'Sunrise practice', caption: 'Yoga on the beach as the day begins.', span: 'tall' },
  { id: 'g20', image: 'wellness-yoga-2', category: 'Wellness', title: 'First light', caption: 'A quiet moment before the island wakes.' },

  { id: 'g21', image: 'exp-sunset-1', category: 'Experiences', title: 'Sunset cruise', caption: 'The dhoni drifting beyond the lagoon.', span: 'wide' },
  { id: 'g22', image: 'exp-snorkel-1', category: 'Experiences', title: 'House reef', caption: 'Snorkelling over the coral gardens.' },
  { id: 'g23', image: 'exp-dive-1', category: 'Experiences', title: 'Into the blue', caption: 'Exploring the outer reef with a guide.' },
  { id: 'g24', image: 'exp-island-2', category: 'Experiences', title: 'The jetty walk', caption: 'A timber pier reaching into clear water.' },

  { id: 'g25', image: 'journal-slow-living', category: 'Island Life', title: 'Quiet shore', caption: 'Palms leaning over soft white sand.' },
  { id: 'g26', image: 'exp-culture-1', category: 'Island Life', title: 'Island palm', caption: 'A leaning palm beside still water.' },
  { id: 'g27', image: 'exp-culture-3', category: 'Island Life', title: 'Eastern beach', caption: 'The wilder shore at low tide.', span: 'tall' },
]
