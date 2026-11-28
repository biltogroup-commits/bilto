// Maakt bij elke build WebP-versies van de foto's in public/images/ (services,
// realisaties): <naam>.webp op volle breedte en <naam>-480.webp voor gsm's,
// plus src/data/image-sizes.json met de echte afmetingen (width/height in de HTML
// tegen verspringende lay-out). Beide zijn gegenereerd en staan in .gitignore.
// Een nieuwe foto = enkel de .jpg toevoegen; de rest gebeurt hier.
import { readdir, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const dirs = ['public/images/services', 'public/images/realisaties'];
const SMALL = 480;
const sizes = {};

async function newer(src, out) {
  try {
    return (await stat(out)).mtimeMs >= (await stat(src)).mtimeMs;
  } catch {
    return false;
  }
}

let made = 0;
for (const dir of dirs) {
  for (const file of await readdir(path.join(root, dir))) {
    if (!/\.jpe?g$/i.test(file)) continue;
    const src = path.join(root, dir, file);
    const base = src.replace(/\.jpe?g$/i, '');
    const { width, height } = await sharp(src).metadata();
    sizes[`/${dir.replace('public/', '')}/${file}`] = { width, height };
    if (!(await newer(src, `${base}.webp`))) {
      await sharp(src).webp({ quality: 74 }).toFile(`${base}.webp`);
      made++;
    }
    if (width > SMALL && !(await newer(src, `${base}-${SMALL}.webp`))) {
      await sharp(src).resize({ width: SMALL }).webp({ quality: 72 }).toFile(`${base}-${SMALL}.webp`);
      made++;
    }
  }
}
await writeFile(path.join(root, 'src/data/image-sizes.json'), JSON.stringify(sizes, null, 2) + '\n');
console.log(`[images] ${Object.keys(sizes).length} foto's, ${made} WebP-bestanden aangemaakt`);
