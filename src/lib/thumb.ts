import { getImage } from 'astro:assets';

/** Width of the generated card thumbnails: about twice the widest card on a wide screen. */
export const THUMB_WIDTH = 640;

/**
 * A small webp of a project's teaser, generated at build time into dist/ (never committed). Teasers are
 * often multi-MB PNGs or GIFs; hot-linking them made every visit decode tens of MB, and pages kept in the
 * back/forward cache or prerendered held on to them, so navigation got slower the more you browsed.
 * Falls back to the original URL if the image cannot be fetched or converted.
 */
export async function thumb(src: string, width?: number, height?: number): Promise<{ src: string; width?: number; height?: number }> {
  try {
    const w = Math.min(THUMB_WIDTH, width ?? THUMB_WIDTH);
    const size = width && height ? { width: w, height: Math.round((w * height) / width) } : { width: w, inferSize: true as const };
    const img = await getImage({ src, ...size, format: 'webp' });
    return { src: img.src, width: Number(img.attributes.width) || undefined, height: Number(img.attributes.height) || undefined };
  } catch {
    return { src, width, height };
  }
}
