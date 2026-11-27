// The Visual guide's screenshots, as scripts/docs-screenshots.mjs took them:
// each image's size in CSS pixels (the file is twice that), where its
// numbered labels go, and for a tool's form, the fields it shows.

import manifest from "./shots.json";

export type ShotLabel = { n: number; x: number; y: number; side: "left" | "right" | "center" };
export type ShotField = { arg: string; label: string };
export type Shot = { file: string; width: number; height: number; markers: ShotLabel[]; fields?: ShotField[] };

const shots = manifest as Record<string, Shot>;

export function shot(id: string): Shot {
  const found = shots[id];
  if (!found) throw new Error(`No screenshot "${id}": add it to scripts/app-shots.mjs and run npm run docs:screenshots`);
  return found;
}

/** The image's URL: its file name carries a hash of its contents. */
export const shotSrc = (id: string) => `/docs/app/shots/${shot(id).file}`;
