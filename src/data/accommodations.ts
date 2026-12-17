export type Accommodation = {
  slug: string
  name: string
  collection: 'Overwater' | 'Beachfront' | 'Residence'
  index: string
  tagline: string
  shortDescription: string
  description: string[]
  capacity: number
  capacityLabel: string
  bedrooms: number
  area: number
  areaLabel: string
  startingPrice: number
  location: string
  view: string
  pool: string
  images: string[]
  amenities: string[]
  highlights: { title: string; text: string }[]
  layout: { label: string; value: string }[]
}

export const accommodations: Accommodation[] = [
  {
    slug: 'ocean-residence',
    name: 'The Ocean Residence',
    collection: 'Residence',
    index: '01',
    tagline: 'A private residence at the edge of the lagoon.',
    shortDescription:
      'An expansive oceanfront residence with a cantilevered infinity pool, open-air living pavilion and uninterrupted horizon views.',
    description: [
      'Set on the western point of the island where the lagoon deepens into indigo, The Ocean Residence is conceived as a series of open pavilions arranged around a central water court. Sliding timber screens dissolve the line between interior and terrace, inviting the trade winds through every room.',
      'Days begin with the horizon framed from bed and end with the sun slipping into the sea from your own infinity pool. A dedicated host is on call throughout your stay to shape each day around your rhythm.',
    ],
    capacity: 2,
    capacityLabel: 'Up to 2 guests',
    bedrooms: 2,
    area: 410,
    areaLabel: '410 m²',
    startingPrice: 3200,
    location: 'Western point, oceanfront',
    view: 'Open ocean horizon',
    pool: '18 m infinity pool',
    images: ['villa-ocean-1', 'villa-ocean-2', 'villa-ocean-3', 'villa-ocean-4'],
    amenities: [
      'Private infinity pool',
      'Direct lagoon steps',
      'Dedicated island host',
      'Open-air living pavilion',
      'Outdoor rain shower',
      'Gym & wellness pavilion',
      'Daily breakfast in residence',
      'Bicycles & golf buggy on call',
    ],
    highlights: [
      { title: 'Cantilevered pool', text: 'An 18-metre infinity edge that visually merges with the Indian Ocean at high tide.' },
      { title: 'Indoor–outdoor living', text: 'Six-metre sliding doors open the living room fully to the sea breeze.' },
      { title: 'Private dining', text: 'A candlelit table for two on your own deck, arranged by your host.' },
    ],
    layout: [
      { label: 'Bedroom', value: '1 king bedroom with ocean outlook' },
      { label: 'Bathroom', value: 'Indoor bath, outdoor rain shower, twin vanity' },
      { label: 'Living', value: 'Open-plan lounge and dining pavilion' },
      { label: 'Outdoor', value: 'Sundeck, infinity pool, dining terrace' },
    ],
  },
  {
    slug: 'grand-beach-villa',
    name: 'The Grand Beach Villa',
    collection: 'Beachfront',
    index: '02',
    tagline: 'Soft sand, dappled shade and the sea at your gate.',
    shortDescription:
      'A beachfront villa tucked behind a screen of palms, with a private garden pool and direct access to a quiet stretch of white sand.',
    description: [
      'The Grand Beach Villa sits just back from the shoreline, screened by mature palms and sea almond trees. Its walled garden holds a private pool and a shaded daybed pavilion, while a private gate leads to one of the island’s most secluded beaches.',
      'Inside, hand-finished plaster walls, woven rattan and pale timber create an easy, barefoot elegance. The bathroom opens to the sky, with an outdoor shower framed by frangipani.',
    ],
    capacity: 2,
    capacityLabel: 'Up to 2 guests (extra bed on request)',
    bedrooms: 1,
    area: 340,
    areaLabel: '340 m²',
    startingPrice: 2400,
    location: 'Eastern beachfront',
    view: 'Private beach & garden',
    pool: '12 m garden pool',
    images: ['villa-beach-1', 'villa-beach-2', 'villa-beach-3', 'villa-beach-4'],
    amenities: [
      'Private garden pool',
      'Direct beach access',
      'Outdoor garden shower',
      'Shaded daybed pavilion',
      'Dedicated beach host',
      'Espresso & tea pavilion',
      'Snorkelling equipment',
      'Sunrise yoga access',
    ],
    highlights: [
      { title: 'Private beach gate', text: 'Step from your garden straight onto a quiet sweep of island shoreline.' },
      { title: 'Garden pool', text: 'A walled 12-metre pool surrounded by tropical planting and sun loungers.' },
      { title: 'Barefoot living', text: 'Woven textures and pale timber designed for unhurried days.' },
    ],
    layout: [
      { label: 'Bedroom', value: '1 king bedroom with garden and sea glimpses' },
      { label: 'Bathroom', value: 'Freestanding bath, indoor and outdoor showers' },
      { label: 'Living', value: 'Lounge with window seat and writing desk' },
      { label: 'Outdoor', value: 'Sundeck, private pool, daybed pavilion, beach gate' },
    ],
  },
  {
    slug: 'overwater-sanctuary',
    name: 'The Overwater Sanctuary',
    collection: 'Overwater',
    index: '03',
    tagline: 'Suspended above a lagoon the colour of glass.',
    shortDescription:
      'An overwater sanctuary reached by a private timber walkway, with glass floor panels, a wide sun deck and steps into the turquoise lagoon.',
    description: [
      'Following a curved jetty to its own quiet stretch of water, The Overwater Sanctuary is a pavilion built lightly above the lagoon. Glass panels set into the floor bring the reef’s shifting light indoors, while a wraparound deck holds sun loungers and a shaded daybed.',
      'Steps descend directly into the lagoon for morning swims, and a freshwater infinity plunge pool sits at the deck’s edge. As evening settles, the underwater lights draw small reef fish toward the villa.',
    ],
    capacity: 2,
    capacityLabel: 'Up to 2 guests',
    bedrooms: 1,
    area: 290,
    areaLabel: '290 m²',
    startingPrice: 2900,
    location: 'North lagoon, overwater',
    view: 'Turquoise lagoon & reef',
    pool: 'Infinity plunge pool',
    images: ['villa-overwater-1', 'villa-overwater-2', 'villa-overwater-3', 'villa-overwater-4'],
    amenities: [
      'Glass-panel floor',
      'Lagoon access steps',
      'Infinity plunge pool',
      'Overwater sun deck',
      'Reef-grade snorkel kit',
      'In-villa breakfast option',
      'Private walkway',
      'Sunset-facing daybed',
    ],
    highlights: [
      { title: 'Lagoon steps', text: 'A private ladder leads from the deck directly into clear water.' },
      { title: 'Glass floor panel', text: 'Watch reef fish drift beneath your feet in the living pavilion.' },
      { title: 'Wraparound deck', text: 'Generous sun deck with infinity plunge pool and shaded lounging.' },
    ],
    layout: [
      { label: 'Bedroom', value: '1 king bedroom with lagoon views' },
      { label: 'Bathroom', value: 'Ocean-view bath and rain shower' },
      { label: 'Living', value: 'Glass-floor lounge and dining nook' },
      { label: 'Outdoor', value: 'Sun deck, plunge pool, daybed, lagoon steps' },
    ],
  },
  {
    slug: 'sunset-pool-villa',
    name: 'The Sunset Pool Villa',
    collection: 'Overwater',
    index: '04',
    tagline: 'The last light of the day, entirely yours.',
    shortDescription:
      'Perched at the lagoon’s outer edge, this villa pairs a spacious indoor-outdoor living room with a large pool oriented to the sunset.',
    description: [
      'Positioned along the outer arc of the jetty, The Sunset Pool Villa is designed around the evening. Its living pavilion opens on two sides, drawing the sea into a generous lounging and dining space, while the pool terrace faces directly west.',
      'A deep soaking tub sits beside a picture window, and the bed is angled toward the horizon. Arrange a private sundowner on your deck and watch the sky turn from gold to rose without leaving the villa.',
    ],
    capacity: 2,
    capacityLabel: 'Up to 2 guests (third guest on request)',
    bedrooms: 1,
    area: 360,
    areaLabel: '360 m²',
    startingPrice: 3800,
    location: 'Western jetty, outer lagoon',
    view: 'Uninterrupted sunset horizon',
    pool: '15 m ocean-view pool',
    images: ['villa-sunset-1', 'villa-sunset-2', 'villa-sunset-3', 'villa-sunset-4'],
    amenities: [
      '15 m sunset-facing pool',
      'Freestanding soaking tub',
      'Private sundowner service',
      'Outdoor dining terrace',
      'Lagoon access steps',
      'Premium minibar',
      'In-villa massage option',
      'Late checkout on request',
    ],
    highlights: [
      { title: 'Sunset orientation', text: 'Pool, deck and bed all face the western horizon.' },
      { title: 'Generous pool', text: 'A 15-metre pool suspended above the lagoon edge.' },
      { title: 'Twilight terrace', text: 'A private dining terrace for two with lantern lighting after dusk.' },
    ],
    layout: [
      { label: 'Bedroom', value: '1 king bedroom facing west' },
      { label: 'Bathroom', value: 'Picture-window soaking tub, rain shower' },
      { label: 'Living', value: 'Double-aspect lounge and dining pavilion' },
      { label: 'Outdoor', value: 'Pool terrace, outdoor dining, sun loungers' },
    ],
  },
  {
    slug: 'two-bedroom-island-residence',
    name: 'The Two-Bedroom Island Residence',
    collection: 'Residence',
    index: '05',
    tagline: 'A compound of pavilions for families and friends.',
    shortDescription:
      'A secluded two-bedroom residence set within walled tropical gardens, featuring a 20-metre pool, outdoor kitchen and expansive living pavilions.',
    description: [
      'Hidden at the island’s quiet southern end, The Two-Bedroom Island Residence is a private compound of three pavilions arranged around a 20-metre pool and a lawn of sea-purslane. Each bedroom opens onto its own garden terrace, giving couples or families space to gather and to retreat.',
      'A long dining pavilion seats eight beside the pool, while an outdoor kitchen hosts private chef evenings. A personal island host and daily breakfast are part of the residence experience.',
    ],
    capacity: 4,
    capacityLabel: 'Up to 4 guests (2 extra beds on request)',
    bedrooms: 2,
    area: 760,
    areaLabel: '760 m²',
    startingPrice: 5600,
    location: 'Southern garden enclave',
    view: 'Walled tropical gardens',
    pool: '20 m private pool',
    images: ['villa-island-1', 'villa-island-2', 'villa-island-3', 'villa-island-4'],
    amenities: [
      '20 m private pool',
      'Two king bedrooms',
      'Outdoor kitchen & chef on request',
      'Private dining for eight',
      'Personal island host',
      'Indoor-outdoor living pavilions',
      'Poolside sauna',
      'Two adult bicycles & buggy',
    ],
    highlights: [
      { title: 'Three-pavilion compound', text: 'Separate sleeping and living pavilions arranged around the pool and garden.' },
      { title: 'Chef’s table at home', text: 'An outdoor kitchen for private dinners prepared by a visiting chef.' },
      { title: 'Walled privacy', text: 'Fully enclosed gardens with direct access to the island’s quiet southern beach.' },
    ],
    layout: [
      { label: 'Bedrooms', value: '2 king bedrooms, each with garden terrace' },
      { label: 'Bathrooms', value: '2 ensuite bathrooms with outdoor showers' },
      { label: 'Living', value: 'Main lounge pavilion, media room' },
      { label: 'Outdoor', value: '20 m pool, dining pavilion, outdoor kitchen, gardens' },
    ],
  },
]

export function getAccommodation(slug: string | undefined): Accommodation | undefined {
  return accommodations.find((item) => item.slug === slug)
}

export const accommodationCollections = ['All', 'Overwater', 'Beachfront', 'Residence'] as const
