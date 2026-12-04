// Converts the original reference images (reference/assets/images/originals)
// into responsive WebP files in public/images. Run with `npm run images`.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const SRC = 'reference/assets/images/originals';
const OUT = 'public/images';
const WIDTHS = [480, 800, 1280, 1920];

// Original hashed filenames -> clean names used by the app.
const NAMES = {
  '0f9bbcb20136051daedc034e3b0d1070_generated_image.png': 'hero-fairhope-pier',
  '6e854f7f1b86bce4036f93fe948c34f2_generated_image.png': 'family-shoreline',
  '40053e6deb1eb53cb8f877647690e107_generated_image.png': 'courtroom',
  '723b8476fcc3d0afcc0fa940247e97af_generated_image.png': 'highway-59-patrol',
  '93f7276a3f1bb358387b5ddbaecde923_generated_image.png': 'gallery-fairhope-pier',
  'b99a8c990853ac53ebf9f5cd2e8f1277_generated_image.png': 'gallery-mobile-bay',
  '9cb8497293dd738b2c1272d86d93006d_generated_image.png': 'gallery-flora-bama',
  '917d98e80e2e12fa5918bc035c9c09f0_generated_image.png': 'gallery-the-hangout',
  '02155d6f1517feba191d233f6402a567_generated_image.png': 'gallery-owa',
};
const cityName = (f) => f.match(/_([a-z-]+-\d)\.jpeg$/)?.[1];

fs.mkdirSync(OUT, { recursive: true });
const manifest = {};
for (const file of fs.readdirSync(SRC)) {
  const name = NAMES[file] || cityName(file);
  if (!name) continue;
  const img = sharp(path.join(SRC, file)).rotate();
  const { width, height } = await img.metadata();
  const widths = WIDTHS.filter((w) => w < width).concat(width > 1920 ? [] : [width]);
  const uniq = [...new Set(widths.map((w) => Math.min(w, 1920)))];
  for (const w of uniq) {
    await sharp(path.join(SRC, file)).rotate().resize({ width: w }).webp({ quality: 78 }).toFile(path.join(OUT, `${name}-${w}.webp`));
  }
  manifest[name] = { widths: uniq, ratio: +(width / height).toFixed(4), original: file };
  console.log(name, `${width}x${height}`, uniq.join(','));
}
fs.writeFileSync('src/data/image-manifest.json', JSON.stringify(manifest, null, 2));

// Favicons from the original logo.
const LOGO = 'reference/assets/logos/a1ba8a823901ed7703abce65b19a7f88_logo.png';
await sharp(LOGO).resize(180).png().toFile('public/apple-touch-icon.png');
await sharp(LOGO).resize(48).png().toFile('public/favicon.png');
await sharp(LOGO).resize(512).png().toFile('public/icons/logo-512.png');
