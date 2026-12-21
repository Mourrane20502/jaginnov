import manifest from '@/assets/images/manifest.json';
import type { ResponsiveImage } from '@/types/content';

const files = import.meta.glob<string>('../assets/images/**/*.webp', { eager: true, import: 'default' });
const sizes: Record<string, number[]> = manifest;

function resolve(key: string): { src: string; width: number; height: number } {
  const src = files[`../assets/images/${key}.webp`];
  const [width, height] = sizes[key] ?? [];
  if (!src || !width || !height) throw new Error(`Image introuvable ou absente du manifeste : ${key}`);
  return { src, width, height };
}

/** Image optimisée (voir scripts/optimize-images.mjs), avec dimensions exactes et variante légère si elle existe. */
export function photo(key: string, alt: string, smallKey?: string): ResponsiveImage {
  const main = resolve(key);
  if (!smallKey) return { ...main, alt };
  const small = resolve(smallKey);
  return { ...main, alt, srcSmall: small.src, smallWidth: small.width };
}
