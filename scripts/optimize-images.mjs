// Convertit les photos sources (assets-src/) en WebP optimisés, aux dimensions utilisées par le site.
// Usage : npm run images
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const src = (name) => resolve(root, 'assets-src', name);
const photo = (name) => src(`photos/${name}`);
const out = (path) => resolve(root, path);

const products = {
  sardines: 'Sardine2.jpg',
  anchois: 'Anchovy1.jpg',
  sardinelles: 'sardinelle-2.jpg',
  maquereau: 'Mackerel-77.jpg',
  chinchard: 'Horse-Mackerel1.jpg',
  bonite: 'bonite20.jpg',
  'mulet-gris': 'G-mulet1.jpg',
};

const gallery = {
  'sardines-hgt': 'sardine-HGT.jpg',
  'anchois-caisse': 'Anchovy-1.jpg',
  'chinchard-caisse': 'Horse-Mackerel2.jpg',
};

const scenes = {
  atlantique: 'atlantic1.jpg',
  rabat: 'Rabat2.jpg',
  peche: 'peche-630x400-1.jpg',
};

const manifest = {};

async function write(pipeline, path, quality = 74) {
  const file = out(path);
  await mkdir(dirname(file), { recursive: true });
  const info = await pipeline.webp({ quality, effort: 6, smartSubsample: true }).toFile(file);
  manifest[path.replace('src/assets/images/', '').replace('.webp', '')] = [info.width, info.height];
  console.log(`✓ ${path} ${info.width}×${info.height} ${Math.round(info.size / 1024)} Ko`);
}

async function brandLogos() {
  const input = sharp(src('logo.png')).ensureAlpha();
  const { data, info } = await input.raw().toBuffer({ resolveWithObject: true });
  const white = Buffer.from(data);
  for (let i = 0; i < white.length; i += 4) {
    const [r, g, b] = [white[i] ?? 0, white[i + 1] ?? 0, white[i + 2] ?? 0];
    const isRedSwoosh = r - Math.max(g, b) > 40;
    if (!isRedSwoosh) {
      white[i] = 255;
      white[i + 1] = 255;
      white[i + 2] = 255;
    }
  }
  await mkdir(out('src/assets/brand'), { recursive: true });
  await sharp(src('logo.png')).png({ compressionLevel: 9 }).toFile(out('src/assets/brand/logo.png'));
  await sharp(white, { raw: info }).png({ compressionLevel: 9 }).toFile(out('src/assets/brand/logo-blanc.png'));
  await sharp(src('logo.png')).png({ compressionLevel: 9 }).toFile(out('public/logo.png'));
  console.log('✓ logos (couleur, blanc, public/logo.png)');
}

async function ogImage() {
  const panel = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="660" height="630">
    <rect width="660" height="630" fill="#0B3C5D"/>
    <text x="64" y="300" font-family="Arial, Helvetica, sans-serif" font-size="46" font-weight="700" fill="#FFFFFF">L'excellence halieutique</text>
    <text x="64" y="360" font-family="Arial, Helvetica, sans-serif" font-size="46" font-weight="700" fill="#FFFFFF">au cœur de l'Atlantique</text>
    <text x="64" y="430" font-family="Arial, Helvetica, sans-serif" font-size="26" fill="#AEDDE2">Exportateur de poissons pélagiques · Maroc</text>
    <rect x="64" y="470" width="120" height="5" rx="2" fill="#F2A541"/>
  </svg>`);
  const logo = await sharp(src('logo.png')).resize({ height: 90 }).toBuffer();
  const logoCard = await sharp({ create: { width: 230, height: 120, channels: 4, background: '#FFFFFF' } })
    .composite([{ input: logo, gravity: 'center' }])
    .png()
    .toBuffer();
  const picture = await sharp(photo(scenes.atlantique)).resize(540, 630, { fit: 'cover' }).toBuffer();
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#0B3C5D' } })
    .composite([
      { input: panel, left: 0, top: 0 },
      { input: picture, left: 660, top: 0 },
      { input: logoCard, left: 64, top: 90 },
    ])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(out('public/og-image.jpg'));
  console.log('✓ public/og-image.jpg');
}

function pngToIco(png) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);
  const entry = Buffer.alloc(16);
  entry[0] = 32;
  entry[1] = 32;
  entry[2] = 0;
  entry[3] = 0;
  entry.writeUInt16LE(1, 4);
  entry.writeUInt16LE(32, 6);
  entry.writeUInt32LE(png.length, 8);
  entry.writeUInt32LE(22, 12);
  return Buffer.concat([header, entry, png]);
}

async function favicons() {
  const src = out('assets-src/logo.png');
  const render = async (size, pad) => {
    const logo = await sharp(src)
      .trim()
      .resize(size - pad * 2, size - pad * 2, {
        fit: 'contain',
        background: { r: 255, g: 255, b: 255, alpha: 0 },
      })
      .png()
      .toBuffer();
    const rx = Math.round(size * 0.2);
    const bg = Buffer.from(
      `<svg width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${rx}" fill="#ffffff"/></svg>`,
    );
    return sharp(bg).composite([{ input: logo, gravity: 'center' }]).png().toBuffer();
  };

  for (const [file, size, pad] of [
    ['public/favicon-32x32.png', 32, 2],
    ['public/favicon.png', 64, 4],
    ['public/apple-touch-icon.png', 180, 14],
  ]) {
    const buf = await render(size, pad);
    await writeFile(out(file), buf);
    console.log(`✓ ${file} (${size}×${size})`);
    if (size === 32) {
      await writeFile(out('public/favicon.ico'), pngToIco(buf));
      console.log('✓ public/favicon.ico (32×32)');
    }
  }
}

async function main() {
  await rm(out('src/assets/images'), { recursive: true, force: true });

  for (const [slug, file] of Object.entries(products)) {
    const base = `src/assets/images/products/${slug}`;
    await write(sharp(photo(file)).resize(640, 800, { fit: 'cover', position: 'attention' }), `${base}.webp`);
    await write(sharp(photo(file)).resize(400, 500, { fit: 'cover', position: 'attention' }), `${base}-400.webp`);
    await write(sharp(photo(file)).resize({ width: 900, withoutEnlargement: true }), `src/assets/images/gallery/${slug}.webp`, 78);
  }

  for (const [name, file] of Object.entries(gallery)) {
    await write(sharp(photo(file)).resize({ width: 900, withoutEnlargement: true }), `src/assets/images/gallery/${name}.webp`, 78);
  }

  for (const [name, file] of Object.entries(scenes)) {
    await write(sharp(photo(file)).resize({ width: 1000, withoutEnlargement: true }), `src/assets/images/scenes/${name}.webp`, 80);
  }

  await writeFile(out('src/assets/images/manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);
  console.log('✓ src/assets/images/manifest.json');

  await brandLogos();
  await favicons();
  await ogImage();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
