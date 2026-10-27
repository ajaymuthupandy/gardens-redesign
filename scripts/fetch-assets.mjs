// Downloads the original Seed Gardens assets into public/images.
// Usage: node scripts/fetch-assets.mjs
import { mkdir, writeFile, access } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const BASE = "https://www.seed-gardens.com/wp-content/uploads/";
const OUT = path.join(process.cwd(), "public", "images");

const range = (prefix, ids, suffix = "-scaled.jpg") =>
  ids.map((id) => `${prefix}${id}${suffix}`);

const groups = {
  hero: [
    "2020/06/seed-gardens-bali-home1-scaled-1.jpg",
    "2020/06/seed-gardens-bali-home2-scaled-1.jpg",
    "2020/06/resa-cahya-qpeuAR2dPU-small-1-scaled.jpg",
  ],
  home: [
    "2020/06/seed-gardens-villa-shanti-1.jpg",
    "2020/06/seed-gardens-lunch-retreat-1.jpg",
    "2020/06/seed-gardens-yoga-shala-1.jpg",
    "2020/06/775419524_01-3727-3-scaled.jpg",
  ],
  retreat: [
    "2020/06/Host-a-Retreat1-1.jpg",
    "2020/06/Host-a-Retreat2.jpg",
    "2020/06/Host-a-Retreat3.jpg",
  ],
  wellness: ["2020/06/Yoga-Shala-1.jpg", "2020/06/Yoga-Shala-3.jpg"],
  suite: range("2020/06/775419524_01-", ["11-1", "7", "19", "21", "2", "4", "1028"]),
  garden: range("2020/06/775419524_01-", ["29", "27", "1122", "1125", "49", "1305", "1131", "28"]),
  studio: range("2020/06/Copy-of-775419524_01-", ["37", "40", "33", "44", "30", "39", "41-1", "34"]),
  food: [
    "2020/06/Food1.jpg",
    ...range("2020/06/775419524_01-", ["6731", "5792-copy", "3727-1", "5738", "6768", "5785"]),
  ],
  gallery: range("2020/06/775419524_01-", [
    "5938", "5946", "5878", "5915-1", "5963", "6261", "6210", "6370", "6828", "6214",
  ]),
  activity: ["2020/06/sacha-verheij-X0rRYtJy0R8-unsplash-scaled.jpg"],
  map: ["2020/06/Seed-Gardens-Map-Landscape-scaled.jpg"],
};

async function exists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

await mkdir(OUT, { recursive: true });

const logo = path.join(OUT, "logo-white.png");
if (!(await exists(logo))) {
  const res = await fetch(BASE + "2018/10/Seed-gardens-white-smaller-2.png");
  if (!res.ok) throw new Error(`logo: HTTP ${res.status}`);
  await writeFile(logo, Buffer.from(await res.arrayBuffer()));
  console.log("ok   logo-white.png");
}

for (const [group, files] of Object.entries(groups)) {
  for (let i = 0; i < files.length; i++) {
    const name = `${group}-${i + 1}.jpg`;
    const dest = path.join(OUT, name);
    if (await exists(dest)) continue;
    const res = await fetch(BASE + files[i]);
    if (!res.ok) {
      console.warn(`FAIL ${name} <- ${files[i]} (HTTP ${res.status})`);
      continue;
    }
    const buf = Buffer.from(await res.arrayBuffer());
    await sharp(buf)
      .rotate()
      .resize({ width: 2200, withoutEnlargement: true })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(dest);
    console.log(`ok   ${name}`);
  }
}
