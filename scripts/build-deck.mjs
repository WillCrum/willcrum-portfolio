// Turns an exported PDF deck into slide images plus a JSON file of links and
// text. Run locally (`npm run deck -- nlq`) and commit the output; the PDF
// itself stays out of the repo.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import path from "node:path";
import { createCanvas } from "@napi-rs/canvas";
import sharp from "sharp";
import * as pdfjs from "pdfjs-dist/legacy/build/pdf.mjs";
import { decks } from "./decks.config.mjs";

const WIDTHS = [1200, 2400]; // keep in step with components/SlideViewer.tsx
const EXPORTS = process.env.DECK_DIR ?? path.join(homedir(), "Documents/Portfolio/PDF exports");
const PDFJS = path.resolve("node_modules/pdfjs-dist") + "/";
const INDEX_SLIDE = 2; // where "back to index" goes
// On-slide buttons that Figma does not export as links; each one (followed by
// an arrow) goes to the next slide.
const NEXT_LABELS = ["Keep reading", "See process", "See undeveloped features"];
const squash = (text) => text.replace(/\s/g, "").replace("→", "->").toLowerCase();

const slug = process.argv[2];
const config = decks[slug];
if (!config) {
  console.error(`Usage: npm run deck -- <${Object.keys(decks).join("|")}>`);
  process.exit(1);
}

const doc = await pdfjs.getDocument({
  data: new Uint8Array(await readFile(path.join(EXPORTS, config.file))),
  standardFontDataUrl: PDFJS + "standard_fonts/",
  cMapUrl: PDFJS + "cmaps/",
  cMapPacked: true,
  wasmUrl: PDFJS + "wasm/",
}).promise;

const outDir = path.join("public/decks", slug);
await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });

const slides = [];
let aspect;

for (let number = 1; number <= doc.numPages; number++) {
  const page = await doc.getPage(number);
  const base = page.getViewport({ scale: 1 });
  aspect ??= base.width / base.height;

  const viewport = page.getViewport({ scale: WIDTHS.at(-1) / base.width });
  const canvas = createCanvas(Math.round(viewport.width), Math.round(viewport.height));
  await page.render({ canvas, canvasContext: canvas.getContext("2d"), viewport }).promise;
  const png = canvas.toBuffer("image/png");
  for (const width of WIDTHS) {
    await sharp(png)
      .resize(width)
      .webp({ quality: 90 })
      .toFile(path.join(outDir, `${number}.${width}.webp`));
  }

  // A rectangle in PDF coordinates → [left, top, width, height] in percent.
  const toBox = (rect) => {
    const [x1, y1, x2, y2] = base.convertToViewportRectangle(rect);
    const percent = (value, total) => Math.round((value / total) * 10000) / 100;
    return [
      percent(Math.min(x1, x2), base.width),
      percent(Math.min(y1, y2), base.height),
      percent(Math.abs(x2 - x1), base.width),
      percent(Math.abs(y2 - y1), base.height),
    ];
  };

  const links = [];
  for (const annotation of await page.getAnnotations()) {
    if (annotation.subtype !== "Link") continue;
    const url = annotation.url ?? annotation.unsafeUrl;
    if (url) {
      if (!/^(https?:|mailto:)/i.test(url)) continue;
      if (url.includes(`figma.com/slides/${config.figmaId}`)) {
        links.push({ slide: INDEX_SLIDE, label: "Back to index", box: toBox(annotation.rect) });
        continue;
      }
      links.push({ href: config.redirects?.[url] ?? url, box: toBox(annotation.rect) });
    } else if (annotation.dest) {
      const dest =
        typeof annotation.dest === "string"
          ? await doc.getDestination(annotation.dest)
          : annotation.dest;
      links.push({ slide: (await doc.getPageIndex(dest[0])) + 1, box: toBox(annotation.rect) });
    }
  }

  const { items } = await page.getTextContent();
  const text = items
    .map((item) => item.str + (item.hasEOL ? "\n" : ""))
    .join("")
    .replace(/[ \t]+/g, " ")
    .trim();

  for (const label of number < doc.numPages ? NEXT_LABELS : []) {
    const wanted = squash(label + "->");
    // The label may be split across several text runs: grow a window until
    // it contains the whole phrase.
    let found;
    for (let start = 0; start < items.length && !found; start++) {
      let joined = "";
      for (let end = start; end < items.length; end++) {
        joined += squash(items[end].str);
        if (joined.startsWith(wanted)) {
          found = items.slice(start, end + 1).filter((item) => item.str.trim());
          break;
        }
        if (!wanted.startsWith(joined)) break;
      }
    }
    if (!found) continue;
    links.push({
      slide: number + 1,
      label,
      box: toBox([
        Math.min(...found.map((i) => i.transform[4])),
        Math.min(...found.map((i) => i.transform[5])),
        Math.max(...found.map((i) => i.transform[4] + i.width)),
        Math.max(...found.map((i) => i.transform[5] + i.height)),
      ]),
    });
  }

  slides.push({ text, links });
}

await mkdir("content/decks", { recursive: true });
await writeFile(
  path.join("content/decks", `${slug}.json`),
  JSON.stringify({ slug, aspect, slides }, null, 2) + "\n",
);
console.log(
  `${slug}: ${slides.length} slides, ${slides.reduce((n, s) => n + s.links.length, 0)} links`,
);
