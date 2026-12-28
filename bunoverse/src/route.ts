export type Route =
  | { section: "lore"; chapter?: string }
  | { section: "gdv"; book?: string; ch?: number }
  | { section: "outer-scrolls"; book?: string; ch?: number };

/** Parse shareable hash routes: #/lore, #/gdv/genesis/1, #/outer-scrolls/1-enoch/1 */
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
  if (parts[0] === "outer-scrolls") {
    const book = parts[1];
    const ch = parts[2] ? Number(parts[2]) : undefined;
    return {
      section: "outer-scrolls",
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

export function outerHref(book?: string, ch?: number): string {
  if (book && ch) return `#/outer-scrolls/${book}/${ch}`;
  if (book) return `#/outer-scrolls/${book}`;
  return "#/outer-scrolls";
}
