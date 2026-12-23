// Optimises the client's own photos (veon/research/thumbs) into public/img as WebP with several widths
// and writes src/data/img-manifest.json (widths and intrinsic size per image) for the <Photo> component.
// Run by hand when the photo set changes: `npm run images`. Not part of `npm run build`.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const SRC = path.resolve(root, "..", "veon", "research", "thumbs");
const OUT = path.join(root, "public", "img");
const MANIFEST = path.join(root, "src", "data", "img-manifest.json");
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(path.dirname(MANIFEST), { recursive: true });

const file = (n) => {
  const hit = fs.readdirSync(SRC).find((f) => f.startsWith(n + "."));
  if (!hit) throw new Error("no source for " + n);
  return path.join(SRC, hit);
};

// name, source number, widths, optional crop (in source pixels) or aspect ratio for a centred cover crop
const jobs = [
  { name: "hero-wide", src: "19", widths: [1920, 1440, 960, 640], crop: { left: 0, top: 150, width: 1920, height: 760 } },
  { name: "hero-tall", src: "19", widths: [864, 640, 432], crop: { left: 100, top: 0, width: 864, height: 1080 } },
  { name: "truck", src: "16", widths: [1200, 800, 480] },
  { name: "win-snow", src: "39", widths: [456] },
  { name: "win-forest", src: "41", widths: [455] },
  { name: "doors", src: "12", widths: [1465, 960, 600] },
  { name: "garden", src: "13", widths: [1465, 960, 600] },
  { name: "terrace", src: "14", widths: [1200, 800, 600] },
  { name: "profile", src: "15", widths: [1465, 960, 600] },
  { name: "logo", src: "01", widths: [480, 240] },
];
// lamination: corner samples (swatch) and textures (large sample)
const lam = { cherry: [42, 43], bog: [44, 45], golden: [46, 47], walnut: [48, 49], anthracite: [50, 51], brown: [52, 53], darkbrown: [54, 55], cream: [56, 57], platinum: [58, 59] };
for (const [k, [corner, tex]] of Object.entries(lam)) {
  jobs.push({ name: `lam-${k}`, src: String(corner), widths: [320, 160], aspect: 1 });
  jobs.push({ name: `tex-${k}`, src: String(tex), widths: [900, 443], aspect: 443 / 284 });
}
// showroom photos from the cards of the «Офіси продажу» page (29 is another brand: never used)
for (const n of [16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 30, 31, 32, 33, 34, 35, 36, 37]) {
  jobs.push({ name: `shop-${n}`, src: String(n), widths: [480, 320], aspect: 4 / 3 });
}

const manifest = {};
for (const j of jobs) {
  const base = sharp(file(j.src)).rotate();
  const meta = await sharp(await base.clone().toBuffer()).metadata();
  let w0 = meta.width, h0 = meta.height;
  let pipeline = () => sharp(file(j.src)).rotate();
  if (j.crop) {
    const c = j.crop;
    pipeline = () => sharp(file(j.src)).rotate().extract(c);
    w0 = c.width; h0 = c.height;
  } else if (j.aspect) {
    let cw = w0, ch = Math.round(w0 / j.aspect);
    if (ch > h0) { ch = h0; cw = Math.round(h0 * j.aspect); }
    const c = { left: Math.round((w0 - cw) / 2), top: Math.round((h0 - ch) / 2), width: cw, height: ch };
    pipeline = () => sharp(file(j.src)).rotate().extract(c);
    w0 = cw; h0 = ch;
  }
  const widths = [...new Set(j.widths.map((w) => Math.min(w, w0)))].sort((a, b) => a - b);
  for (const w of widths) {
    await pipeline().resize({ width: w }).webp({ quality: j.name === "logo" ? 90 : 78 }).toFile(path.join(OUT, `${j.name}-${w}.webp`));
  }
  manifest[j.name] = { widths, width: w0, height: h0 };
  console.log(j.name, widths.join(","), `${w0}x${h0}`);
}
// favicon from the brand mark
await sharp(file("00")).resize(32).png().toFile(path.join(OUT, "favicon-32.png"));
await sharp(file("00")).resize(180).png().toFile(path.join(OUT, "favicon-180.png"));
fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
console.log("manifest:", Object.keys(manifest).length, "images");
