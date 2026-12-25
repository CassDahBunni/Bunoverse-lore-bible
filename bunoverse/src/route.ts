export type Route =
  | { section: "lore"; chapter?: string }
  | { section: "gdv"; book?: string; ch?: number };

/** Parse shareable hash routes: #/lore, #/lore/canon, #/gdv, #/gdv/genesis/1 */
export function parseHash(hash: string): Route {
  const raw = hash.replace(/^#/, "") || "/lore";
  const parts = raw.split("/").filter(Boolean);
  if (parts[0] === "gdv") {
    const book = parts[1];
    const ch = parts[2] ? Number(parts[2]) : undefined;
    return {
      section: "gdv",
      book,
      ch: ch && Number.isFinite(ch) ? ch : undefined,
    };
  }
  return { section: "lore", chapter: parts[1] };
}

export function loreHref(chapter?: string): string {
  return chapter ? `#/lore/${chapter}` : "#/lore";
}

export function gdvHref(book?: string, ch?: number): string {
  if (book && ch) return `#/gdv/${book}/${ch}`;
  if (book) return `#/gdv/${book}`;
  return "#/gdv";
}
