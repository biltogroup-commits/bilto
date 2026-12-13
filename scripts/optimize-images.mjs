// Maakt bij elke build WebP-versies van de foto's in public/images/ (services,
// realisaties): <naam>.webp op volle breedte, <naam>-480.webp en <naam>-720.webp
// voor gsm's (720 = scherm van 375 px met een pixeldichtheid van 2),
// plus src/data/image-sizes.json met de echte afmetingen (width/height in de HTML
// tegen verspringende lay-out). Beide zijn gegenereerd en staan in .gitignore.
// Een nieuwe foto = enkel de .jpg toevoegen; de rest gebeurt hier.
import { readdir, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const dirs = ['public/images/services', 'public/images/realisaties'];
const SMALL = [480, 720];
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
    for (const w of SMALL) {
      if (width > w && !(await newer(src, `${base}-${w}.webp`))) {
        await sharp(src).resize({ width: w }).webp({ quality: 72 }).toFile(`${base}-${w}.webp`);
        made++;
      }
    }
  }
}
await writeFile(path.join(root, 'src/data/image-sizes.json'), JSON.stringify(sizes, null, 2) + '\n');
console.log(`[images] ${Object.keys(sizes).length} foto's, ${made} WebP-bestanden aangemaakt`);
