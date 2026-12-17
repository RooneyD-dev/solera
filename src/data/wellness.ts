export type Treatment = {
  name: string
  duration: string
  price: number
  description: string
}

export type WellnessProgramme = {
  name: string
  nights: string
  summary: string
  includes: string[]
}

export const wellnessPillars = [
  {
    title: 'Quiet by design',
    text: 'Treatment spaces are set apart from the life of the island, among gardens and over the water, so that rest is never interrupted.',
  },
  {
    title: 'Island botanicals',
    text: 'Oils and scrubs are made in small batches using coconut, frangipani, sea salt and herbs grown on the island.',
  },
  {
    title: 'Movement at your pace',
    text: 'From sunrise yoga on the sand to private sessions with a movement coach, the programme adapts to how you wish to feel.',
  },
]

export const treatmentSpaces = [
  {
    title: 'Overwater treatment pavilions',
    text: 'Three glass-floored treatment rooms suspended above the lagoon, opened to the sea breeze.',
    image: 'wellness-spa-1',
  },
  {
    title: 'Garden spa suites',
    text: 'Two couples’ suites within the spa garden, each with its own steam room, outdoor bath and daybed.',
    image: 'wellness-spa-2',
  },
  {
    title: 'Movement & meditation spaces',
    text: 'A timber yoga shala facing east, a floating meditation deck and a well-equipped garden gym.',
    image: 'wellness-spa-3',
  },
]

export const treatments: Treatment[] = [
  {
    name: 'SOLÉRA Signature Ritual',
    duration: '120 mins',
    price: 380,
    description: 'A full-body journey that begins with a frangipani foot ritual and ends with warm coconut oil and a scalp massage.',
  },
  {
    name: 'Lagoon Deep Tissue',
    duration: '90 mins',
    price: 260,
    description: 'Slow, focused pressure using warmed oil and smooth sea shells to release tension from travel and time at sea.',
  },
  {
    name: 'Frangipani Bloom Facial',
    duration: '75 mins',
    price: 240,
    description: 'A calming facial using island-sourced botanicals to hydrate and brighten sun-kissed skin.',
  },
  {
    name: 'Island Spice Body Polish',
    duration: '60 mins',
    price: 190,
    description: 'A salt and spice exfoliation with warmed coconut oil, leaving skin soft and lightly scented.',
  },
  {
    name: 'Meditation & Breathwork',
    duration: '60 mins',
    price: 160,
    description: 'A private guided practice on the eastern deck, timed to sunrise or sunset.',
  },
  {
    name: 'In-Residence Massage',
    duration: '60 mins',
    price: 210,
    description: 'A therapist comes to your villa for an unhurried massage on your own terrace.',
  },
]

export const programmes: WellnessProgramme[] = [
  {
    name: 'Island Reset',
    nights: '5 nights',
    summary: 'A gentle return to balance through daily movement, restorative treatments and a nourishing menu.',
    includes: ['Daily breakfast & lunch', 'Two 90-minute treatments', 'Private yoga class', 'Island garden walk'],
  },
  {
    name: 'Rest & Reflect',
    nights: '7 nights',
    summary: 'A slower, inward week combining quiet mornings, breathwork and long afternoons by the water.',
    includes: ['Daily breakfast', 'Three treatments', 'Two meditation sessions', 'Sunset dhoni cruise'],
  },
  {
    name: 'Time Together',
    nights: '3 nights',
    summary: 'A short escape for two, with shared rituals, a private dinner and unhurried mornings.',
    includes: ['Daily breakfast', 'Couples’ treatment', 'Private beach dinner', 'Sunrise yoga for two'],
  },
]

export const dailyRhythm = [
  { time: '06:45', label: 'Sunrise yoga & stretch', place: 'Eastern beach' },
  { time: '08:00', label: 'Mindful breakfast', place: 'THE PALM' },
  { time: '10:00', label: 'Spa & treatment hours begin', place: 'Spa overwater pavilions' },
  { time: '16:30', label: 'Guided meditation', place: 'Lagoon deck' },
  { time: '18:00', label: 'Sunset breathwork', place: 'Western beach' },
]

export const wellnessImages = {
  hero: 'hero-wellness',
  spa: ['wellness-spa-1', 'wellness-spa-2', 'wellness-spa-3', 'wellness-spa-4'],
  yoga: ['wellness-yoga-1', 'wellness-yoga-2', 'wellness-yoga-3', 'wellness-yoga-4'],
}
