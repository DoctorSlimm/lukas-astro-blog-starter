import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import type { FontStyle, FontWeight } from "satori";
const resolve = createRequire(import.meta.url).resolve;
export type FontOptions = {
  name: string;
  data: Buffer;
  weight: FontWeight;
  style: FontStyle;
};

// Use the same locally installed font as the site. No font API call during build.
export default async function loadFonts(): Promise<FontOptions[]> {
  return Promise.all(([400, 700] as const).map(async weight => ({
    name: "IBM Plex Mono",
    data: await readFile(resolve("@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-" + weight + "-normal.woff")),
    weight,
    style: "normal" as const,
  })));
}
