export type Venue = {
  slug: string
  name: string
  kicker: string
  setting: string
  summary: string
  description: string[]
  hours: string
  dressCode: string
  seating: string
  images: string[]
  menu: { course: string; dish: string; note: string }[]
  notes: string[]
}

export const venues: Venue[] = [
  {
    slug: 'aurel',
    name: 'AUREL',
    kicker: 'Signature fine dining',
    setting: 'Above the lagoon',
    summary: 'A tasting menu shaped by the ocean, served in an intimate pavilion above the water.',
    description: [
      'AUREL is the island’s signature restaurant: twelve tables, a single nightly seating and a kitchen that cooks with the day’s catch and the garden’s harvest. The dining room opens on three sides to the lagoon, so the sound of water is part of every course.',
      'The menu follows a short, seasonal path — small plates of raw reef fish, fire-cooked seafood and a dessert built around coconut and island honey. Each dish can be paired with wines from the cellar or with house-made infusions.',
    ],
    hours: '19:00 – 22:30, Tuesday to Sunday',
    dressCode: 'Resort elegant',
    seating: '12 tables · indoor and terrace',
    images: ['hero-dining', 'dining-aurel-1', 'dining-aurel-2', 'dining-aurel-3', 'dining-aurel-4'],
    menu: [
      { course: 'To begin', dish: 'Reef fish crudo', note: 'Coconut vinegar, finger lime, sea herbs' },
      { course: 'Warm', dish: 'Charred pumpkin & curry leaf', note: 'Pumpkin seed praline, tamarind' },
      { course: 'From the sea', dish: 'Fire-roasted line-caught fish', note: 'Shellfish butter, garden greens' },
      { course: 'To finish', dish: 'Coconut & island honey', note: 'Toasted rice ice cream, palm sugar' },
    ],
    notes: ['Vegetarian and pescatarian menus available', 'Advance reservation recommended', 'Children over 12 welcome'],
  },
  {
    slug: 'tide',
    name: 'TIDE',
    kicker: 'Oceanfront dining',
    setting: 'On the sand',
    summary: 'Barefoot lunches and long dinners beside the water, with the day’s catch cooked over fire.',
    description: [
      'TIDE sits directly on the western beach, its tables set in the sand beneath a light canopy of timber and woven pandanus. It is the island’s most relaxed restaurant and its most social — a place to linger over lunch while the lagoon shifts through its blues.',
      'The kitchen works around a wood-fired grill and a raw bar. Whole fish is brought to the table to choose, then cooked simply with lime, chilli and herbs from the garden. As evening falls, lanterns are lit along the shoreline.',
    ],
    hours: '12:00 – 23:00, daily',
    dressCode: 'Barefoot casual',
    seating: 'Beach tables and shaded deck',
    images: ['dining-tide-1', 'dining-tide-2', 'dining-tide-3', 'dining-tide-4'],
    menu: [
      { course: 'Raw bar', dish: 'Tuna & coconut ceviche', note: 'Green chilli, lime leaf, crisp shallot' },
      { course: 'From the grill', dish: 'Whole fish of the day', note: 'Chargrilled, with lime, chilli & garden herbs' },
      { course: 'Island plates', dish: 'Wood-fired flatbread', note: 'Smoked aubergine, tomato, herbs' },
      { course: 'Sweet', dish: 'Tropical fruit & lime sorbet', note: 'Whatever is ripest that morning' },
    ],
    notes: ['Walk-ins welcome, reservations advised for sunset', 'Children’s menu available', 'Sandals optional, shoes unnecessary'],
  },
  {
    slug: 'the-palm',
    name: 'THE PALM',
    kicker: 'Relaxed island dining',
    setting: 'In the garden',
    summary: 'A relaxed all-day table in the shade of the coconut grove, for families and unhurried afternoons.',
    description: [
      'Tucked into the island’s coconut grove, THE PALM is an open-sided pavilion of pale timber and cooling fans. Mornings bring a generous breakfast spread of island fruit, house-baked pastries and eggs cooked to order.',
      'Through the day the kitchen serves light plates, wood-oven pizzas and dishes made with vegetables from the garden. It is a place for long family lunches, board games after breakfast and the occasional energetic child.',
    ],
    hours: '07:00 – 22:00, daily',
    dressCode: 'Relaxed',
    seating: 'Open pavilion and garden terrace',
    images: ['dining-palm-1', 'dining-palm-2', 'dining-palm-3', 'dining-palm-4'],
    menu: [
      { course: 'Breakfast', dish: 'Island breakfast table', note: 'Tropical fruit, house pastries, eggs to order' },
      { course: 'Midday', dish: 'Garden bowl', note: 'Herbs, avocado, coconut rice, lime' },
      { course: 'Wood oven', dish: 'Flatbread of the day', note: 'Hot from the oven, with garden salad' },
      { course: 'For sharing', dish: 'Island fruit plate', note: 'Papaya, mango, coconut, calamansi' },
    ],
    notes: ['All-day dining', 'Children’s and toddler menus', 'High chairs available on request'],
  },
  {
    slug: 'solera-cellar',
    name: 'SOLÉRA CELLAR',
    kicker: 'Private dining',
    setting: 'Below the garden',
    summary: 'An intimate candlelit room for private dinners, wine tastings and celebrations.',
    description: [
      'Set beneath the garden, the SOLÉRA CELLAR is a private room lined with dark timber and softly glowing wine racks. A single table seats ten, lit by candles and a low hanging lantern, with a dedicated host pouring from a considered list of old- and new-world bottles.',
      'Choose a tasting menu with wine pairings, or work with the kitchen to design something personal — a family feast, a milestone birthday, a quiet last-night dinner. The room can also be arranged for small tastings of island infusions and champagne.',
    ],
    hours: 'By reservation only, 19:00 – 23:00',
    dressCode: 'Smart resort',
    seating: 'Private table for up to 10 guests',
    images: ['dining-cellar-1', 'dining-cellar-2', 'dining-aurel-1'],
    menu: [
      { course: 'Opening', dish: 'Champagne & canapés', note: 'A selection of three small bites' },
      { course: 'Tasting', dish: 'Five-course seasonal menu', note: 'Guided by the produce of the day' },
      { course: 'Paired', dish: 'Cellar wine flight', note: 'Five pours chosen by the host' },
      { course: 'Final', dish: 'Aged rum & island chocolate', note: 'Local cacao, spiced honey, candied lime' },
    ],
    notes: ['Exclusive use for the evening', 'Wine list available on request', 'Bespoke menus with 48 hours’ notice'],
  },
]

export function getVenue(slug: string | undefined): Venue | undefined {
  return venues.find((item) => item.slug === slug)
}
