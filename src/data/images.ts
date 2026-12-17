import manifest from './imageManifest.json'

export type ImageRecord = {
  file: string
  alt: string
  pexelsId: string
  sourceUrl: string
  license: string
}

export const images = manifest as Record<string, ImageRecord>

export function img(key: string): string {
  return images[key]?.file ?? `/images/${key}.jpg`
}

export function imgAlt(key: string): string {
  return images[key]?.alt ?? 'SOLÉRA private island resort, Maldives'
}
