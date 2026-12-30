import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const source = join(root, "stockfiles");
const mediaDir = join(root, "public", "media");
const publicDir = join(root, "public");

const mediaFiles = [
  "vital-based.png",
  "pedigree-leather.png",
  "pedigree-pos.png",
  "tujijue.png",
  "transfer.png",
  "guest-house.png",
  "laundromat.png",
  "nk-homecare.png",
  "kpcc.png",
  "pedigree-pos.mp4",
  "tujijue.mp4",
  "transfer.mp4",
  "hero-keyboard.mp4",
  "hero-poster.jpg",
  "joseph.jpg",
  "spotlight-logo-cream.svg",
];

const iconFiles = [
  "favicon.svg",
  "favicon.ico",
  "apple-touch-icon.png",
  "icon-512.png",
];

mkdirSync(mediaDir, { recursive: true });

function copy(files, destination) {
  for (const name of files) {
    const from = join(source, name);
    if (existsSync(from)) {
      copyFileSync(from, join(destination, name));
    }
  }
}

copy(mediaFiles, mediaDir);
copy(iconFiles, publicDir);
