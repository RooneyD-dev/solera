export type JournalBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'quote'; text: string }

export type JournalArticle = {
  slug: string
  category: 'Island Living' | 'Architecture' | 'Ocean' | 'Wellness' | 'Dining' | 'Travel'
  title: string
  standfirst: string
  excerpt: string
  date: string
  readTime: string
  image: string
  body: JournalBlock[]
}

export const journalArticles: JournalArticle[] = [
  {
    slug: 'the-art-of-slow-living',
    category: 'Island Living',
    title: 'The art of slow living on a small island',
    standfirst: 'On an island you can walk across in twenty minutes, the day is measured differently.',
    excerpt: 'Without traffic, appointments or the pull of a schedule, the island teaches a different pace — one shaped by light, tide and appetite.',
    date: '2026-11-18',
    readTime: '5 min read',
    image: 'journal-slow-living',
    body: [
      { type: 'p', text: 'There is a particular moment on a small island when the morning’s urgency quietly leaves you. Perhaps it is on the first morning, when you wake to the sound of water rather than an alarm. Perhaps it is on the third afternoon, when you realise you have nowhere to be and nothing to check.' },
      { type: 'p', text: 'Islands have their own clocks. Light arrives early here, spilling across the lagoon and into the room before the air has warmed. By mid-morning the sun is high and the shade of a palm tree becomes the most desirable place on earth. In the late afternoon, the heat softens and the island seems to breathe out.' },
      { type: 'h2', text: 'A day without a schedule' },
      { type: 'p', text: 'Slow living is not a performance; it is simply the decision not to fill every hour. On SOLÉRA we like to say that the best itineraries have room in them — a long breakfast, an unplanned swim, a book finished in one sitting beneath the trees.' },
      { type: 'quote', text: 'The island does not ask you to do anything. It only asks you to notice.' },
      { type: 'p', text: 'Structure, when you want it, is gentle: a yoga session at sunrise, a table held for lunch, a boat waiting at a time that suits you. And when you want nothing at all, the island is happy to leave you be.' },
    ],
  },
  {
    slug: 'architecture-that-listens-to-the-sea',
    category: 'Architecture',
    title: 'Architecture that listens to the sea',
    standfirst: 'The buildings of SOLÉRA are designed to step lightly and open generously.',
    excerpt: 'From raised timber decks to roofs that follow the trade winds, the island’s architecture begins with the climate rather than a concept.',
    date: '2026-10-27',
    readTime: '6 min read',
    image: 'journal-architecture',
    body: [
      { type: 'p', text: 'A building on a coral island has very little room for arrogance. The ground is sand and coral, the air is salt and moisture, and the sun is relentless. Stay long enough and the island will teach you how a house should behave.' },
      { type: 'p', text: 'At SOLÉRA, the architecture begins with three simple gestures: raise the floor, open the walls and let the roof reach out. Villas are lifted on low piles so the sand can move freely beneath them. Sliding timber screens open entire rooms to the trade winds. Deep eaves and thatched or pale timber roofs keep the heat of the day far from the interiors.' },
      { type: 'h2', text: 'Materials that age well' },
      { type: 'p', text: 'Weathered timber, hand-trowelled plaster, coral-stone walls and woven pandanus sit comfortably beside the natural world. These are materials that mellow with salt air rather than fight it, and local craftspeople are involved wherever their skills bring something the drawing cannot.' },
      { type: 'p', text: 'Nothing is styled to look perfect. A slight irregularity in a hand-finished wall, a gently fading textile, the pattern of light through a woven screen: these are the details that make a place feel lived-in and true.' },
      { type: 'quote', text: 'The best buildings here do not stand out from the island. They help you see it more clearly.' },
      { type: 'p', text: 'The result is a resort that never resembles a city hotel dropped into paradise. Instead, each pavilion feels like a natural extension of the shoreline, opening its arms to the lagoon and inviting the sea breeze inside.' },
    ],
  },
  {
    slug: 'inside-the-coral-garden',
    category: 'Ocean',
    title: 'Inside the coral garden',
    standfirst: 'A short swim from the beach, the house reef is the island’s most extraordinary address.',
    excerpt: 'Few things reward patience like a coral reef. Drift slowly, look twice, and the lagoon reveals a world of colour, movement and small dramas.',
    date: '2026-10-02',
    readTime: '5 min read',
    image: 'journal-reef',
    body: [
      { type: 'p', text: 'The first thing you notice is the quiet. Floating face down over a reef, the outside world reduces to the rhythm of your own breathing and the soft crackle of tiny shrimp and fish moving through coral branches.' },
      { type: 'p', text: 'A coral reef is a city. Branching corals form the apartment blocks; parrotfish graze along the rooftops; a moray eel watches from a shadowed doorway. A turtle, unbothered by your presence, rises slowly for air and glides back to the sea floor.' },
      { type: 'h2', text: 'How to look' },
      { type: 'p', text: 'The secret to reef-watching is simply to slow down. Find one patch of coral and remain still for a minute or two. What first looked like a single grey shape will become a dozen species. Always float rather than stand, keep a respectful distance and never touch the reef.' },
      { type: 'quote', text: 'The reef does not perform. It simply goes about its day, and invites you to watch.' },
      { type: 'p', text: 'On SOLÉRA, our marine team shares this world through guided snorkelling safaris. They know where the resident green turtles feed, which outcrop shelters the shyest reef fish, and how to help you see more with less effort.' },
    ],
  },
  {
    slug: 'the-quiet-luxury-of-rest',
    category: 'Wellness',
    title: 'The quiet luxury of rest',
    standfirst: 'What if the most indulgent thing you did this year was truly rest?',
    excerpt: 'True wellness is less about doing more and more about making space — for sleep, for breath, for the simple pleasure of feeling well.',
    date: '2026-09-14',
    readTime: '4 min read',
    image: 'journal-wellness',
    body: [
      { type: 'p', text: 'We tend to think of wellness as an achievement: a retreat completed, a routine perfected, a list of practices ticked off. But on an island where the day begins with soft light and ends with the sound of the sea, wellness becomes something simpler. It becomes the freedom to rest.' },
      { type: 'p', text: 'At the spa, treatments are unhurried by design. There is no rush to move you along to the next thing. A therapist might leave you for five minutes after a massage, simply to lie quietly beneath a light blanket while the sea moves below.' },
      { type: 'h2', text: 'Small rituals for a long week' },
      { type: 'p', text: 'You do not need an island to borrow a little of this. Wake with the light rather than a screen. Take your first tea outside. Stretch slowly before you look at a single message. Breathe deeply before a meal.' },
      { type: 'quote', text: 'Rest is not something you earn at the end of a busy week. It is something you are allowed to choose.' },
      { type: 'p', text: 'The aim of SOLÉRA’s wellness offering is not to send you home with a programme but with a feeling: that you have been genuinely looked after, and that slowing down is still available to you.' },
    ],
  },
  {
    slug: 'a-menu-written-by-the-tide',
    category: 'Dining',
    title: 'A menu written by the tide',
    standfirst: 'The island’s kitchens begin every morning with the day’s catch and whatever the garden offers.',
    excerpt: 'Good island cooking is not complicated. It begins with extraordinary ingredients and the confidence to treat them simply.',
    date: '2026-08-21',
    readTime: '5 min read',
    image: 'journal-dining',
    body: [
      { type: 'p', text: 'In the kitchen at TIDE, the menu for the evening is rarely finished before lunch. That morning’s catch dictates what will be cooked over the fire; the garden decides which herbs and leaves will go with it.' },
      { type: 'p', text: 'This way of cooking is sometimes called market-led, but here it is closer to island-led. It means the freshest fish is simply grilled with lime and salt. It means pumpkin from the garden is charred with curry leaves and served with tamarind. Nothing is disguised; everything is treated with care.' },
      { type: 'h2', text: 'From garden to plate' },
      { type: 'p', text: 'The gardens supply herbs, greens, bananas, papaya and coconut to every kitchen on the island. Compost from the kitchens returns to the soil, and the fish are chosen with the team who bring them in, respecting seasons and size.' },
      { type: 'quote', text: 'A good dish should taste of where it was made. Here, that means the sea, the sand and the garden after rain.' },
      { type: 'p', text: 'Whether you choose the tasting menu at AUREL or a barefoot lunch at THE PALM, the philosophy is the same: let the island speak, and add only what makes it clearer.' },
    ],
  },
  {
    slug: 'arriving-by-seaplane',
    category: 'Travel',
    title: 'Arriving by seaplane',
    standfirst: 'The journey to the island is itself a first glimpse of the Maldives at its most astonishing.',
    excerpt: 'Twenty minutes after leaving the runway, the world below dissolves into turquoise, cobalt and rings of coral — a geography best seen from the air.',
    date: '2026-07-09',
    readTime: '4 min read',
    image: 'journal-arrival',
    body: [
      { type: 'p', text: 'There is a moment shortly after take-off when the last of the city slips away and the ocean turns a colour you have only ever seen in photographs. Everyone on board goes quiet. Below, the atoll unspools like a map drawn in water.' },
      { type: 'p', text: 'Atolls are rings of coral that rise a few metres from the sea, each enclosing a lagoon of impossibly clear water. From the air, the colours are the story: white sand, pale aquamarine, deep indigo, and the dark fringe of reef where the ocean suddenly gives way.' },
      { type: 'h2', text: 'A gentle entry' },
      { type: 'p', text: 'A SOLÉRA host meets you at the seaplane terminal and travels with you to the island. On arrival, the formalities are brief — there is a cold towel, a chilled drink and a golf buggy waiting to take you to your villa. Within an hour of landing, you can be barefoot in the lagoon.' },
      { type: 'quote', text: 'The most beautiful arrival is not the fastest one. It is the one that makes you understand where you are.' },
      { type: 'p', text: 'Because seaplane flights operate only in daylight, we recommend planning international arrivals before mid-afternoon. Our reservations team will help you coordinate timings, luggage and a private transfer boat where it suits your journey.' },
    ],
  },
]

export function getArticle(slug: string | undefined): JournalArticle | undefined {
  return journalArticles.find((item) => item.slug === slug)
}
