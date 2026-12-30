import manifest from "./media-manifest.json";

type Entry = { width?: number; height?: number };
const files: Record<string, Entry> = manifest;

export function mediaExists(file: string): boolean {
  return Object.hasOwn(files, file);
}

export function mediaUrl(file: string): string {
  return `/media/${file}`;
}

export type Dimensions = { width: number; height: number } | null;

export function mediaDimensions(file: string): Dimensions {
  const entry = files[file];
  if (!entry || entry.width === undefined || entry.height === undefined) {
    return null;
  }
  return { width: entry.width, height: entry.height };
}
