// Make a web copy of a photo with nothing but its pixels.
// Decodes the photo to raw pixels (applying its rotation), then builds a brand-new
// image from those pixels alone, so no EXIF/GPS/XMP/ICC or other metadata can carry over.
// Usage: node scripts/clean-photo.mjs <input> <output.webp> [max width, default 2400] [center x]
// center x (pixels in the original): crop the sides so this column ends up exactly in the
// middle, e.g. the court's centre line on the landing photo.
import sharp from 'sharp';

const [input, output, width = '2400', centerX] = process.argv.slice(2);
if (!input || !output) {
  console.error('usage: node scripts/clean-photo.mjs <input> <output.webp> [max width]');
  process.exit(1);
}

let img = sharp(input).rotate();
if (centerX) {
  const { width: w, height: h } = await sharp(await img.clone().toBuffer()).metadata();
  const cx = Number(centerX);
  const half = Math.min(cx, w - cx);
  img = sharp(await img.toBuffer()).extract({
    left: Math.round(cx - half),
    top: 0,
    width: Math.round(half * 2),
    height: h,
  });
}
const { data, info } = await img
  .resize({ width: Number(width), withoutEnlargement: true })
  .toColourspace('srgb')
  .removeAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const out = await sharp(data, { raw: { width: info.width, height: info.height, channels: info.channels } })
  .webp({ quality: 75 })
  .toFile(output);

const meta = await sharp(output).metadata();
const leftovers = ['exif', 'xmp', 'icc', 'iptc'].filter((k) => meta[k]);
if (leftovers.length) {
  console.error(`metadata still present: ${leftovers.join(', ')}`);
  process.exit(1);
}
console.log(`${output}: ${out.width}x${out.height}, ${Math.round(out.size / 1024)} KB, no metadata`);
