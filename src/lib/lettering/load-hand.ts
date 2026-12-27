import type { Font } from "opentype.js";
import type { Hand, Substitutions } from "@/types/lettering";

const fonts = new Map<string, Promise<Font>>();

function addJoins(font: Font) {
  const { features, lookups } = font.tables.gsub as unknown as Substitutions;
  const used = new Set(features.flatMap(({ feature }) => feature.lookupListIndexes));
  const joins = lookups.flatMap(({ lookupType }, i) => (lookupType === 4 && !used.has(i) ? [i] : []));
  for (const { tag, feature } of features) {
    if (tag === "liga") feature.lookupListIndexes = [...new Set([...feature.lookupListIndexes, ...joins])];
  }
}

export function loadHand(id: Hand["id"]): Promise<Font> {
  let font = fonts.get(id);
  if (!font) {
    font = Promise.all([import("opentype.js"), fetch(`/fonts/${id}.ttf`)]).then(async ([opentype, file]) => {
      if (!file.ok) throw new Error(`Font ${id} failed to load: ${file.status}`);
      const font = opentype.parse(await file.arrayBuffer());
      if (id === "great-vibes") addJoins(font);
      return font;
    });
    font.catch(() => fonts.delete(id));
    fonts.set(id, font);
  }
  return font;
}
