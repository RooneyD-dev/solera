export type Experience = {
  slug: string
  name: string
  category: 'Ocean' | 'Sailing' | 'Island' | 'Private' | 'Culture'
  index: string
  summary: string
  description: string[]
  duration: string
  groupLabel: string
  fromPrice: number
  images: string[]
  highlights: { title: string; text: string }[]
  includes: string[]
  bestTime: string
}

export const experiences: Experience[] = [
  {
    slug: 'private-yacht-charter',
    name: 'Private Yacht Charter',
    category: 'Sailing',
    index: '01',
    summary: 'A day aboard your own crewed yacht, charting the atoll at your own pace.',
    description: [
      'Set out after breakfast aboard a private motor yacht with a small crew devoted entirely to your party. Your captain knows these waters intimately and will shape the day around the tide, the light and your curiosity.',
      'Drop anchor beside a deserted sandbank, swim in water so clear it feels weightless, and take lunch on deck while the boat turns slowly on its anchor. As afternoon softens, sail home along the outer reef.',
    ],
    duration: 'Full day, 10:00 – 17:00',
    groupLabel: 'Up to 8 guests',
    fromPrice: 2400,
    images: ['hero-experiences', 'exp-yacht-2', 'exp-sunset-1'],
    highlights: [
      { title: 'Your own crew', text: 'Captain, steward and chef dedicated to your party for the day.' },
      { title: 'Sandbank anchorage', text: 'A private stop on a sandbar that appears only at low tide.' },
      { title: 'Tailored route', text: 'The itinerary follows the conditions and whatever draws your eye.' },
    ],
    includes: ['Private yacht & crew', 'Lunch and refreshments on board', 'Snorkelling equipment', 'Island transfers'],
    bestTime: 'Year-round; calmer seas in the dry season',
  },
  {
    slug: 'sunset-cruise',
    name: 'Sunset Dhoni Cruise',
    category: 'Sailing',
    index: '02',
    summary: 'A slow glide across the lagoon aboard a restored traditional dhoni as the sky turns gold.',
    description: [
      'As the heat leaves the day, step aboard a restored Maldivian dhoni and let the engine settle into a low murmur. The boat traces the lagoon’s outer curve while canapés and chilled sparkling wine are served on cushioned deck seating.',
      'The crew will pause where the light is best, drifting just offshore as the sun meets the horizon — close enough to feel the swell, far enough for total quiet.',
    ],
    duration: '2 hours, from 17:30',
    groupLabel: 'Up to 10 guests',
    fromPrice: 420,
    images: ['exp-sunset-1', 'exp-yacht-2', 'villa-ocean-3'],
    highlights: [
      { title: 'Traditional dhoni', text: 'A beautifully restored Maldivian sailing boat with cushioned decks.' },
      { title: 'Curated canapés', text: 'A small tasting of island bites prepared by the kitchen each evening.' },
      { title: 'Golden-hour pause', text: 'The captain finds a quiet anchorage for the sun’s final moments.' },
    ],
    includes: ['Private dhoni cruise', 'Canapés and sparkling wine', 'Soft drinks for younger guests', 'Island transfers'],
    bestTime: 'Daily, weather permitting',
  },
  {
    slug: 'snorkelling-safari',
    name: 'House Reef & Snorkelling Safari',
    category: 'Ocean',
    index: '03',
    summary: 'Drift over coral gardens and meet the reef’s resident turtles, rays and shoals of reef fish.',
    description: [
      'Our house reef begins a few fin-kicks from the beach and deepens into a coral garden alive with colour. Join a marine guide for a slow, unhurried drift along its edge, pausing wherever something catches your eye.',
      'For those who wish to see further, a short boat ride reaches an outer patch reef where green turtles feed in the shallows. A guide stays with you throughout, teaching as much or as little as you like.',
    ],
    duration: '2 – 3 hours',
    groupLabel: 'Up to 6 guests',
    fromPrice: 180,
    images: ['exp-snorkel-1', 'exp-snorkel-2', 'exp-snorkel-3'],
    highlights: [
      { title: 'Marine guide', text: 'A resident naturalist introduces the reef and its inhabitants.' },
      { title: 'House reef access', text: 'Step in from the beach and drift along the coral edge.' },
      { title: 'Outer reef boat trip', text: 'A short transfer to a quieter patch reef with resident turtles.' },
    ],
    includes: ['Snorkelling mask & fins', 'Flotation vest on request', 'Marine guide', 'Drinking water'],
    bestTime: 'Morning, when the water is calmest',
  },
  {
    slug: 'scuba-diving',
    name: 'Scuba & Reef Discovery',
    category: 'Ocean',
    index: '04',
    summary: 'Descend into the atoll’s clear blue in the company of an experienced dive guide.',
    description: [
      'Whether you are discovering scuba for the first time or returning to old, familiar depths, the atoll offers calm lagoons for training and dramatic channel walls for qualified divers. Every dive is guided in small groups.',
      'Our dive base runs a full equipment service and a range of PADI-certified courses. Discover dives take place in the sheltered lagoon, while certified divers can explore the outer reef’s drop-offs and coral pinnacles.',
    ],
    duration: 'Half day, 08:00 – 12:30',
    groupLabel: 'Up to 4 guests per guide',
    fromPrice: 260,
    images: ['exp-dive-1', 'exp-dive-2', 'exp-dive-3'],
    highlights: [
      { title: 'Small dive groups', text: 'No more than four divers per guide is our standard.' },
      { title: 'Discover scuba', text: 'A gentle first-timer experience in the calm lagoon.' },
      { title: 'Outer reef walls', text: 'Guided excursions to coral pinnacles and channel drop-offs.' },
    ],
    includes: ['Tanks, weights & equipment', 'PADI-certified guide', 'Dive boat transfer', 'Fruit and water between dives'],
    bestTime: 'Year-round; clearer visibility from November to April',
  },
  {
    slug: 'island-exploration',
    name: 'Island & Garden Exploration',
    category: 'Island',
    index: '05',
    summary: 'Walk the island’s quiet paths, from its native forest to the sandbank on its eastern tip.',
    description: [
      'For a small coral island, SOLÉRA holds a remarkable variety of landscapes. Join a member of the island team for a gentle morning walk through the native forest, past the vegetable gardens and the coconut grove, and out onto the sandspit.',
      'Along the way you will learn which plants the island uses in its kitchen and spa, how the gardens are tended, and why the eastern sandbank shifts shape with every monsoon.',
    ],
    duration: '90 minutes',
    groupLabel: 'Up to 8 guests',
    fromPrice: 90,
    images: ['exp-island-1', 'exp-island-2', 'exp-island-3'],
    highlights: [
      { title: 'Native forest walk', text: 'Shaded paths through sea almond, screwpine and coconut palms.' },
      { title: 'Island gardens', text: 'See the herbs, greens and fruit grown for the resort’s kitchens.' },
      { title: 'Sandspit at low tide', text: 'A wilder edge of the island where the lagoon meets the open sea.' },
    ],
    includes: ['Local island guide', 'Refreshing towels & water', 'Reusable water flask', 'All-ages welcome'],
    bestTime: 'Early morning or late afternoon',
  },
  {
    slug: 'water-sports',
    name: 'Lagoon Water Sports',
    category: 'Ocean',
    index: '06',
    summary: 'Kayaks, paddleboards and sailing dinghies on the calm, waist-deep lagoon.',
    description: [
      'The lagoon on the island’s eastern side is a natural playground: calm, shallow and clear enough to see the sand beneath you. Kayaks and stand-up paddleboards are ready at the beach hut for those who wish to explore at their own pace.',
      'For something more structured, a member of the water sports team can introduce you to basic sailing or accompany you on a guided paddle across the lagoon to the channel edge.',
    ],
    duration: 'From 1 hour',
    groupLabel: 'Individual or small groups',
    fromPrice: 45,
    images: ['exp-water-1', 'exp-water-2', 'exp-water-3'],
    highlights: [
      { title: 'Kayaks & paddleboards', text: 'Complimentary for guests throughout the day.' },
      { title: 'Guided lagoon paddle', text: 'A relaxed two-hour guided crossing with a beach team member.' },
      { title: 'Intro to sailing', text: 'Basic sailing tuition on a small dinghy in the sheltered lagoon.' },
    ],
    includes: ['Kayak, paddleboard or dinghy', 'Support from the beach team', 'Life jackets on request', 'Rinse & towel facilities'],
    bestTime: 'Morning or late afternoon, year-round',
  },
  {
    slug: 'private-celebrations',
    name: 'Private Celebrations',
    category: 'Private',
    index: '07',
    summary: 'An anniversary on the sandbank, a birthday beneath the palms, a proposal as the sun goes down.',
    description: [
      'Some moments deserve an island entirely attuned to them. Our team will help you plan a private occasion — a candlelit table set on a sandbank, a cocktail reception on the beach, or a quiet proposal arranged down to the last lantern.',
      'Every celebration is shaped from scratch, with a dedicated coordinator, a private setting away from other guests, and a menu designed with the kitchen.',
    ],
    duration: 'Bespoke',
    groupLabel: 'From 2 to 30 guests',
    fromPrice: 650,
    images: ['exp-celebrate-1', 'dining-cellar-1', 'exp-sunset-1'],
    highlights: [
      { title: 'Sandbank dinners', text: 'A table for two on a private sandbank, reached by boat at dusk.' },
      { title: 'Beach gatherings', text: 'Lantern-lit receptions for family and friends on the western beach.' },
      { title: 'Dedicated planning', text: 'One coordinator guides every detail from first idea to final toast.' },
    ],
    includes: ['Private venue', 'Bespoke menu & drinks', 'Décor and lighting', 'Dedicated celebration coordinator'],
    bestTime: 'Advanced notice recommended, at least 14 days',
  },
  {
    slug: 'cultural-experiences',
    name: 'Culture & Local Islands',
    category: 'Culture',
    index: '08',
    summary: 'A respectful glimpse into Maldivian island life, its craftsmanship and its seafaring traditions.',
    description: [
      'The Maldives is far more than its postcards. Accompanied by a local guide, our cultural visits offer an understanding of daily life on neighbouring inhabited islands, from boat building to lacquer work and weaving.',
      'Visits are arranged with respect and sensitivity, with modest dress and the guidance of our team. If you would like to learn a traditional craft, a small hands-on session can be arranged with a local artisan.',
    ],
    duration: 'Half day, 09:00 – 13:00',
    groupLabel: 'Up to 6 guests',
    fromPrice: 210,
    images: ['exp-culture-1', 'exp-culture-2', 'exp-culture-3'],
    highlights: [
      { title: 'Local island visit', text: 'A guided walk through streets, harbour and community spaces.' },
      { title: 'Craft session', text: 'A small-group session in lacquer or weaving with a local artisan.' },
      { title: 'Boat-building heritage', text: 'Learn how traditional Maldivian dhonis are shaped by hand.' },
    ],
    includes: ['Local guide & boat transfer', 'Bottled water', 'Craft session materials', 'Contribution to community programme'],
    bestTime: 'Weekday mornings; modest dress recommended',
  },
]

export function getExperience(slug: string | undefined): Experience | undefined {
  return experiences.find((item) => item.slug === slug)
}

export const experienceCategories = ['All', 'Sailing', 'Ocean', 'Island', 'Private', 'Culture'] as const
