// Generates a WebP copy of every raster image in public/images at each width
// in WIDTHS (never upscaled). Runs before dev and build; output is gitignored.
import { copyFile, mkdir, readdir, stat } from "node:fs/promises";
import { availableParallelism } from "node:os";
import path from "node:path";
import sharp from "sharp";

const SOURCE = "public/images";
const OUTPUT = "public/optimized";
const WIDTHS = [640, 1200, 2400]; // keep in step with next.config.ts
const QUALITY = 90;

const files = (await readdir(SOURCE, { recursive: true })).filter((f) => /\.(png|jpe?g|webp)$/i.test(f));
let made = 0;

async function convert(file) {
  const source = path.join(SOURCE, file);
  const sourceStat = await stat(source);
  const meta = await sharp(source).metadata();

  for (const width of WIDTHS) {
    const target = path.join(OUTPUT, `${file}.${width}.webp`);
    const existing = await stat(target).catch(() => null);
    if (existing && existing.mtimeMs >= sourceStat.mtimeMs) continue;

    await mkdir(path.dirname(target), { recursive: true });
    const { size } = await sharp(source)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: QUALITY })
      .toFile(target);
    // Re-encoding an already-compressed WebP can make it bigger.
    if (meta.format === "webp" && meta.width <= width && size > sourceStat.size) {
      await copyFile(source, target);
    }
    made++;
  }
}

const queue = [...files];
await Promise.all(
  Array.from({ length: availableParallelism() }, async () => {
    while (queue.length) await convert(queue.pop());
  }),
);

console.log(`optimize-images: ${files.length} sources, ${made} files written`);
