import { copyFileSync, existsSync, mkdirSync, readFileSync, unlinkSync, writeFileSync } from "node:fs";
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
    const to = join(destination, name);
    if (existsSync(from)) {
      copyFileSync(from, to);
    } else if (existsSync(to)) {
      unlinkSync(to);
    }
  }
}

function dimensions(file) {
  const bytes = readFileSync(file);

  if (
    bytes.length >= 24 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47
  ) {
    return {
      width: bytes.readUInt32BE(16),
      height: bytes.readUInt32BE(20),
    };
  }

  if (bytes.length >= 4 && bytes[0] === 0xff && bytes[1] === 0xd8) {
    let offset = 2;
    while (offset + 9 < bytes.length) {
      if (bytes[offset] !== 0xff) {
        offset += 1;
        continue;
      }
      const marker = bytes[offset + 1];
      if (marker === 0xd9 || marker === 0xda) break;
      const length = bytes.readUInt16BE(offset + 2);
      if (
        (marker >= 0xc0 && marker <= 0xc3) ||
        (marker >= 0xc5 && marker <= 0xc7) ||
        (marker >= 0xc9 && marker <= 0xcb) ||
        (marker >= 0xcd && marker <= 0xcf)
      ) {
        return {
          height: bytes.readUInt16BE(offset + 5),
          width: bytes.readUInt16BE(offset + 7),
        };
      }
      offset += 2 + length;
    }
  }

  return null;
}

copy(mediaFiles, mediaDir);
copy(iconFiles, publicDir);

const manifest = {};
for (const name of mediaFiles) {
  const file = join(mediaDir, name);
  if (existsSync(file)) {
    manifest[name] = dimensions(file) ?? {};
  }
}

writeFileSync(
  join(root, "lib", "media-manifest.json"),
  JSON.stringify(manifest, null, 2) + "\n",
);
