// Astro's sharp service, except that an animated GIF becomes its first frame. Astro keeps every frame
// (`pages: -1`), which turned 4 MB teaser GIFs into 2–4 MB animated webp thumbnails that decode nonstop.
import sharpService from 'astro/assets/services/sharp';
import type { LocalImageService } from 'astro';
import sharp from 'sharp';

const isGif = (b: Uint8Array) => b[0] === 0x47 && b[1] === 0x49 && b[2] === 0x46; // "GIF"

const service: LocalImageService = {
  ...sharpService,
  async transform(inputBuffer, transform, config, logger) {
    const input = isGif(inputBuffer) ? new Uint8Array(await sharp(inputBuffer, { pages: 1 }).png().toBuffer()) : inputBuffer;
    return sharpService.transform(input, transform, config, logger);
  },
};

export default service;
