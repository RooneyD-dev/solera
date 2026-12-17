// Downloads licensed Pexels imagery into public/images and writes src/data/imageManifest.json
// Run with: node scripts/fetch-images.mjs
import { mkdir, writeFile, access } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outDir = path.join(root, 'public', 'images')

/** key, pexels photo id, target width, alt text */
export const ASSETS = [
  // Heroes & large editorial
  ['hero-home', 28843924, 1680, 'Aerial view of a tropical private-island resort ringed by a turquoise lagoon'],
  ['hero-resort', 27099924, 1680, 'Tropical island resort surrounded by turquoise water'],
  ['hero-accommodation', 1456293, 1680, 'Aerial view of overwater villas above a turquoise lagoon in the Maldives'],
  ['hero-experiences', 39242795, 1680, 'Luxury yacht silhouetted against a glowing ocean sunset'],
  ['hero-dining', 38700518, 1680, 'Warmly lit dining room with tropical artwork and wicker chandeliers'],
  ['hero-wellness', 37719548, 1680, 'Restful outdoor massage treatment beside calm water'],
  ['hero-destination', 16064677, 1680, 'Aerial view of a Maldives island resort surrounded by turquoise ocean and coral reef'],
  ['hero-gallery', 1450352, 1680, 'Aerial shot of overwater bungalows on turquoise water'],
  ['hero-journal', 1268873, 1680, 'Heron on a quiet beach before oceanfront bungalows at sunset'],
  ['hero-reservations', 6044984, 1680, 'Aerial view of a luxury Maldives resort with white sand and turquoise lagoon'],
  ['hero-contact', 279574, 1680, 'Tropical island pier lined with palms above clear turquoise sea'],
  ['cta-bg', 28843919, 1680, 'Aerial view of a Maldives beach resort'],
  ['explorer-base', 4118275, 1680, 'Aerial photograph of a tropical island'],
  ['island-overview', 1591366, 1200, 'Resort villas among palm trees in warm island sunlight'],

  // Accommodation
  ['villa-ocean-1', 1268871, 1300, 'Infinity pool overlooking the ocean at a luxury Maldives resort'],
  ['villa-ocean-2', 12720684, 1100, 'Modern living room with ocean view and warm timber finishes'],
  ['villa-ocean-3', 28843956, 1100, 'Sunrise view from an oceanfront villa in the Maldives'],
  ['villa-ocean-4', 12720666, 1100, 'Seaside lounge seating overlooking turquoise water'],
  ['villa-beach-1', 40808313, 1300, 'Modern beachside villa with private pool and sun deck'],
  ['villa-beach-2', 2476632, 1100, 'Tropical villa with private pool steps from the beach'],
  ['villa-beach-3', 28542403, 1100, 'Beachfront pool framed by palms at Ifuru Island, Maldives'],
  ['villa-beach-4', 3320508, 1100, 'Tropical villa by the sea with an infinity pool'],
  ['villa-overwater-1', 9149402, 1300, 'Idyllic overwater bungalow surrounded by turquoise water and palms in the Maldives'],
  ['villa-overwater-2', 374549, 1100, 'Overwater villa terrace above crystal-clear Maldivian water'],
  ['villa-overwater-3', 39592033, 1100, 'Overwater bungalows on a calm turquoise lagoon with a heron on the deck'],
  ['villa-overwater-4', 9394274, 1100, 'Thatched overwater bungalows on turquoise water under a clear blue sky'],
  ['villa-sunset-1', 12431670, 1300, 'Elegant Maldives overwater villa with infinity pool and ocean view'],
  ['villa-sunset-2', 2548565, 1100, 'Golden-hour view of a wooden deck by the sea in the Maldives'],
  ['villa-sunset-3', 3320509, 1100, 'Couple relaxing at a tropical resort beside an infinity pool'],
  ['villa-sunset-4', 7137664, 1100, 'Timber deck and infinity pool overlooking the sea'],
  ['villa-island-1', 1198838, 1300, 'Aerial view of a luxury villa with a swimming pool over the Maldives lagoon'],
  ['villa-island-2', 34359836, 1100, 'Coastal view of a modern pool framed by palms beside a sandy beach'],
  ['villa-island-3', 1591366, 1100, 'Luxury resort villas among palms in warm sunlight'],
  ['villa-island-4', 30037393, 1100, 'Aerial view of water villas encircling a turquoise lagoon and island'],

  // Experiences
  ['exp-yacht-2', 1167023, 1100, 'Yacht deck at sunset in clear tropical water'],
  ['exp-sunset-1', 14011948, 1300, 'Luxury yacht cruising calm water during sunset'],
  ['exp-snorkel-1', 29594597, 1300, 'Snorkeler exploring clear turquoise water in the Maldives'],
  ['exp-snorkel-2', 4747783, 1100, 'Snorkeler standing in turquoise lagoon water with mask and flippers'],
  ['exp-snorkel-3', 40635936, 1100, 'Snorkeler swimming among stingrays and reef sharks in the Maldives'],
  ['exp-dive-1', 4766962, 1300, 'Scuba diver gliding through vibrant underwater marine life'],
  ['exp-dive-2', 4973961, 1100, 'Vibrant coral reef in the Maldives teeming with fish'],
  ['exp-dive-3', 8029908, 1100, 'Scuba diver navigating colourful coral formations'],
  ['exp-island-1', 31875072, 1300, 'White sandy beach with a leaning palm tree in the Maldives'],
  ['exp-island-2', 9149277, 1100, 'Wooden jetty stretching into turquoise water from a tropical Maldives beach'],
  ['exp-island-3', 31343388, 1100, 'Palm trees framing a bright turquoise shoreline in Fuvahmulah, Maldives'],
  ['exp-water-1', 36661715, 1300, 'Speedboat passing overwater villas in the Maldives'],
  ['exp-water-2', 9394655, 1100, 'Aerial view of two swimmers in turquoise lagoon water'],
  ['exp-water-3', 4747788, 1100, 'Swimmer in flippers gliding through clear blue water'],
  ['exp-celebrate-1', 8633813, 1300, 'Private open-air dining tables under a thatched roof'],
  ['exp-culture-1', 32434814, 1300, 'Palm tree leaning over turquoise water in Male, Maldives'],
  ['exp-culture-2', 8711555, 1100, 'Leaning palms over a quiet tropical beach'],
  ['exp-culture-3', 39633371, 1100, 'Tropical beach with a leaning palm and turquoise ocean'],

  // Dining
  ['dining-aurel-1', 22994309, 1300, 'Artfully plated gourmet seafood dish'],
  ['dining-aurel-2', 6875317, 1200, 'Elegant bamboo-toned restaurant interior with warm timber furniture'],
  ['dining-aurel-3', 20802711, 1100, 'Seafood dish with mussels in vibrant orange sauce'],
  ['dining-aurel-4', 23644633, 1100, 'Gourmet appetiser elegantly plated on white porcelain'],
  ['dining-tide-1', 16771749, 1300, 'Open-air restaurant with natural timber furniture in tropical sunlight'],
  ['dining-tide-2', 1327393, 1100, 'Gourmet meal elegantly plated with vegetables and sauce'],
  ['dining-tide-3', 19647375, 1100, 'Bright restaurant interior with wooden furniture and lush plants'],
  ['dining-tide-4', 8194817, 1100, 'Gourmet plated dish with rich sauce and garnishes'],
  ['dining-palm-1', 5607958, 1300, 'Lush tropical restaurant interior with warm lighting and greenery'],
  ['dining-palm-2', 32225876, 1100, 'Cosy seating nook surrounded by tropical plants'],
  ['dining-palm-3', 2451264, 1100, 'Modern dining table with timber chairs and houseplants'],
  ['dining-palm-4', 40495403, 1100, 'Tropical mural behind a timber dining setting with plants'],
  ['dining-cellar-1', 32276402, 1300, 'Intimate timber dining room with warm lighting and tropical plants'],
  ['dining-cellar-2', 7627408, 1100, 'Plates of dishes and glasses of wine on a wooden table'],

  // Wellness
  ['wellness-spa-1', 19641817, 1200, 'Soothing massage therapy in a tranquil spa setting'],
  ['wellness-spa-2', 4599396, 1100, 'Therapist giving a relaxing back massage in a serene spa'],
  ['wellness-spa-3', 6628606, 1100, 'Spa massage with essential oils for relaxation'],
  ['wellness-spa-4', 19666192, 1100, 'Guest receiving a calming neck massage in a spa'],
  ['wellness-yoga-1', 4811133, 1300, 'Woman practising yoga on the beach at sunrise beside gentle waves'],
  ['wellness-yoga-2', 13894711, 1100, 'Silhouette of a woman in a yoga pose on a beach at sunrise'],
  ['wellness-yoga-3', 5928335, 1100, 'Woman practising yoga on the sand at sunrise'],
  ['wellness-yoga-4', 14252564, 1100, 'Beach yoga and meditation at sunset'],

  // Journal
  ['journal-slow-living', 28281016, 1300, 'Serene tropical beach with palms, clear ocean and soft sand'],
  ['journal-architecture', 27099923, 1300, 'Aerial view of an overwater bungalow on a turquoise lagoon'],
  ['journal-reef', 5805482, 1300, 'Vibrant tropical fish swimming through a coral reef in clear blue water'],
  ['journal-wellness', 18187122, 1300, 'Silhouette of a woman practising yoga on a jetty at sunrise'],
  ['journal-dining', 27774175, 1300, 'Exquisite plated vegetarian dish with herbs on a rustic plate'],
  ['journal-arrival', 15883559, 1300, 'Seaplane docked at a waterfront under clear blue skies in the Maldives'],
  ['journal-travel', 1456296, 1300, 'Aerial view of Maldivian islands seen from a seaplane'],
]

const manifestPath = path.join(root, 'src', 'data', 'imageManifest.json')

async function exists(p) {
  try { await access(p); return true } catch { return false }
}

async function fetchPhoto(id, width) {
  const base = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg`
  let res = await fetch(`${base}?auto=compress&cs=tinysrgb&w=${width}`, { headers: { 'User-Agent': 'Mozilla/5.0' } })
  let type = res.headers.get('content-type') || ''
  let buf = res.ok ? Buffer.from(await res.arrayBuffer()) : null
  if (!buf || !type.includes('image')) {
    // fallback: read og:image from the photo page (handles newer filename slugs)
    const page = await fetch(`https://www.pexels.com/photo/${id}/`, { headers: { 'User-Agent': 'Mozilla/5.0' } })
    const html = await page.text()
    const m = html.match(/<meta[^>]+property="og:image"[^>]+content="([^"]+)"/i) || html.match(/<meta[^>]+content="([^"]+)"[^>]+property="og:image"/i)
    if (!m) throw new Error(`no image found for ${id}`)
    const url = m[1].replace(/[?&](w|h|dpr|fit)=[^&]*/g, '').replace(/\?$/, '') + `?auto=compress&cs=tinysrgb&w=${width}`
    res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } })
    if (!res.ok) throw new Error(`fallback failed ${id}: ${res.status}`)
    buf = Buffer.from(await res.arrayBuffer())
  }
  return buf
}

async function run() {
  await mkdir(outDir, { recursive: true })
  const manifest = {}
  let cursor = 0
  let failed = []
  async function worker() {
    while (cursor < ASSETS.length) {
      const [key, id, width, alt] = ASSETS[cursor++]
      try {
        const file = path.join(outDir, `${key}.jpg`)
        if (!(await exists(file))) {
          const buf = await fetchPhoto(id, width)
          await writeFile(file, buf)
        }
        manifest[key] = {
          file: `/images/${key}.jpg`,
          alt,
          pexelsId: String(id),
          sourceUrl: `https://www.pexels.com/photo/${id}/`,
          license: 'Pexels License (free to use)',
        }
        console.log('ok', key)
      } catch (e) {
        failed.push([key, id, e.message])
        console.error('FAIL', key, id, e.message)
      }
    }
  }
  // keep manifest keys in declaration order
  for (const [key, id, , alt] of ASSETS) {
    manifest[key] = { file: `/images/${key}.jpg`, alt, pexelsId: String(id), sourceUrl: `https://www.pexels.com/photo/${id}/`, license: 'Pexels License (free to use)' }
  }
  await Promise.all(Array.from({ length: 6 }, worker))
  for (const [key] of failed) delete manifest[key]
  // restore order
  const ordered = {}
  for (const [key] of ASSETS) if (manifest[key]) ordered[key] = manifest[key]
  await writeFile(manifestPath, JSON.stringify(ordered, null, 2))
  console.log(`Done. ${Object.keys(ordered).length}/${ASSETS.length} images ready, ${failed.length} failed.`)
  if (failed.length) process.exitCode = 1
}

run()
