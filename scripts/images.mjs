// Build-time image pipeline (replaces the Vercel image optimizer, which
// does not exist on a static Cloudflare Pages site).
//
//   1. Put source photos in images-src/  (hero.jpg, project-1-before.jpg, ...)
//   2. npm run images
//   3. Commit public/img and src/content/images.json
//
// Each source becomes AVIF, WebP and JPEG at several widths, and the
// manifest records its dimensions so <Picture> can reserve space (no CLS).
import { mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = "images-src";
const OUT = "public/img";
const WIDTHS = [480, 800, 1200, 1600];

await mkdir(OUT, { recursive: true });
const files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png|webp|tiff?)$/i.test(f));
const manifest = {};

for (const file of files) {
  const name = path.parse(file).name;
  const input = sharp(path.join(SRC, file)).rotate();
  const meta = await input.metadata();
  const widths = WIDTHS.filter((w) => w <= meta.width);
  if (widths.length === 0) widths.push(meta.width);
  for (const w of widths) {
    const resized = input.clone().resize({ width: w });
    await resized.clone().avif({ quality: 55 }).toFile(`${OUT}/${name}-${w}.avif`);
    await resized.clone().webp({ quality: 72 }).toFile(`${OUT}/${name}-${w}.webp`);
    await resized.clone().jpeg({ quality: 78, mozjpeg: true }).toFile(`${OUT}/${name}-${w}.jpg`);
  }
  manifest[name] = { width: meta.width, height: meta.height, widths };
  console.log(`${name}: ${widths.join(", ")}`);
}

await writeFile("src/content/images.json", JSON.stringify(manifest, null, 2) + "\n");
console.log(`${files.length} image(s) processed.`);
