import { useEffect, useMemo, useRef, useState } from "react";
import { gdvHref, type Route } from "../route";

type Verse = [number, string, string, string];
type Chapter = { ch: number; by: string; verses: Verse[] };
type BookFile = { book: string; slug: string; chapters: Chapter[] };
type BookMeta = { book: string; slug: string; chapters: number[]; file: string };
type IndexFile = {
  title: string;
  coverage: string;
  chapterCount: number;
  incoming: string;
  books: BookMeta[];
};

const cache = new Map<string, BookFile>();

/** Short names people type in the jump box, mapped to book slugs. */
const BOOK_ALIAS: Record<string, string> = {
  gen: "genesis",
  ge: "genesis",
  ex: "exodus",
  exo: "exodus",
  lev: "leviticus",
  num: "numbers",
  deut: "deuteronomy",
  dt: "deuteronomy",
  josh: "joshua",
  judg: "judges",
  "1 sam": "1-samuel",
  "1sam": "1-samuel",
  "2 sam": "2-samuel",
  "2sam": "2-samuel",
  "1 kgs": "1-kings",
  "1 kings": "1-kings",
  "2 kgs": "2-kings",
  "2 kings": "2-kings",
  "1 chr": "1-chronicles",
  "1 chronicles": "1-chronicles",
  "2 chr": "2-chronicles",
  "2 chronicles": "2-chronicles",
  ezr: "ezra",
  neh: "nehemiah",
  est: "esther",
  psalm: "psalms",
  ps: "psalms",
  prov: "proverbs",
  prv: "proverbs",
  pr: "proverbs",
  eccl: "ecclesiastes",
  ecc: "ecclesiastes",
  ecclesiastes: "ecclesiastes",
};

function resolveBook(index: IndexFile, raw: string): BookMeta | undefined {
  const q = raw.trim().toLowerCase().replace(/-/g, " ");
  const slug = BOOK_ALIAS[q] || BOOK_ALIAS[q.replace(/\s+/g, "")] || q.replace(/\s+/g, "-");
  return index.books.find((b) => b.book === q || b.slug === slug);
}

async function loadIndex(): Promise<IndexFile> {
  const res = await fetch("/gdv-bible/index.json");
  if (!res.ok) throw new Error("could not load the gdv bible index");
  return res.json();
}

async function loadBook(file: string): Promise<BookFile> {
  const hit = cache.get(file);
  if (hit) return hit;
  const res = await fetch(`/gdv-bible/${file}`);
  if (!res.ok) throw new Error("could not load " + file);
  const data = (await res.json()) as BookFile;
  cache.set(file, data);
  return data;
}

function jumpTo(book: string, ch: number) {
  window.location.hash = gdvHref(book, ch);
}

export function GdvBible({ route }: { route: Extract<Route, { section: "gdv" }> }) {
  const [index, setIndex] = useState<IndexFile | null>(null);
  const [book, setBook] = useState<BookFile | null>(null);
  const [error, setError] = useState<string>("");
  const [jump, setJump] = useState<string>("");
  const [query, setQuery] = useState<string>("");
  const [hits, setHits] = useState<{ book: string; slug: string; ch: number; verse: number; text: string }[]>([]);
  const [searching, setSearching] = useState<boolean>(false);
  const [searched, setSearched] = useState<boolean>(false);
  const [jumpError, setJumpError] = useState<string>("");
  const [focus, setFocus] = useState<{ slug: string; ch: number; verse: number } | null>(null);
  const readerRef = useRef<HTMLElement | null>(null);

  const slug = route.book || "genesis";
  const chNum = route.ch || 1;

  useEffect(() => {
    loadIndex()
      .then(setIndex)
      .catch((err: Error) => setError(err.message));
  }, []);

  const meta = index?.books.find((b) => b.slug === slug) || index?.books[0];

  useEffect(() => {
    if (!meta) return;
    let live = true;
    // drop the previous book so a chapter switch never flashes the wrong text
    setBook((prev) => (prev?.slug === meta.slug ? prev : null));
    loadBook(meta.file)
      .then((data) => {
        if (live) setBook(data);
      })
      .catch((err: Error) => setError(err.message));
    return () => {
      live = false;
    };
  }, [meta]);

  const chapter = useMemo(() => {
    if (!book) return null;
    return book.chapters.find((c) => c.ch === chNum) || book.chapters[0] || null;
  }, [book, chNum]);

  const flat = useMemo(() => {
    if (!index) return [] as { slug: string; book: string; ch: number }[];
    return index.books.flatMap((b) => b.chapters.map((ch) => ({ slug: b.slug, book: b.book, ch })));
  }, [index]);

  const here = flat.findIndex((e) => e.slug === (meta?.slug || slug) && e.ch === (chapter?.ch || chNum));
  const prev = here > 0 ? flat[here - 1] : null;
  const next = here >= 0 && here < flat.length - 1 ? flat[here + 1] : null;

  function openChapter(book: string, ch: number, verse?: number) {
    setHits([]);
    setSearched(false);
    setJumpError("");
    setFocus(verse ? { slug: book, ch, verse } : null);
    if ((route.book || "genesis") === book && (route.ch || 1) === ch) {
      const el = verse ? document.getElementById("gdv-v-" + verse) : readerRef.current;
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    jumpTo(book, ch);
  }

  function onJump() {
    const q = jump.trim().toLowerCase();
    if (!q || !index) return;
    const m = q.match(/^(.+?)\s+(\d+)$/);
    if (m) {
      const found = resolveBook(index, m[1]);
      if (found && found.chapters.includes(Number(m[2]))) {
        openChapter(found.slug, Number(m[2]));
        return;
      }
      setJumpError("couldn't find that chapter. try genesis 1, 1 sam 5, or ecclesiastes 2");
      return;
    }
    const bookOnly = resolveBook(index, q);
    if (bookOnly) {
      openChapter(bookOnly.slug, bookOnly.chapters[0]);
      return;
    }
    setJumpError("couldn't find that book. try genesis, 1 samuel, or job");
  }

  async function onSearch() {
    const q = query.trim().toLowerCase();
    if (!q || !index) {
      setHits([]);
      setSearched(false);
      return;
    }
    setSearching(true);
    setSearched(true);
    const found: { book: string; slug: string; ch: number; verse: number; text: string }[] = [];
    try {
      for (const b of index.books) {
        const data = await loadBook(b.file);
        for (const c of data.chapters) {
          for (const v of c.verses) {
            const blob = `${v[1]} ${v[2]} ${v[3]}`.toLowerCase();
            if (blob.includes(q)) {
              found.push({ book: b.book, slug: b.slug, ch: c.ch, verse: v[0], text: v[2] || v[1] });
              if (found.length >= 40) break;
            }
          }
          if (found.length >= 40) break;
        }
        if (found.length >= 40) break;
      }
      setHits(found);
    } catch (err) {
      setError(err instanceof Error ? err.message : "search failed");
    } finally {
      setSearching(false);
    }
  }

  useEffect(() => {
    // typed urls and the back button should not keep a search-hit highlight from another chapter
    setFocus((prev) => (prev && prev.slug === slug && prev.ch === chNum ? prev : null));
  }, [slug, chNum]);

  useEffect(() => {
    if (!chapter || !book) return;
    const match = focus && focus.slug === book.slug && focus.ch === chapter.ch;
    const verseEl = match ? document.getElementById("gdv-v-" + focus.verse) : null;
    const target = verseEl || readerRef.current;
    // wait a tick so the chapter text is in the page before scrolling to it
    const timer = window.setTimeout(() => {
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 0);
    return () => window.clearTimeout(timer);
  }, [chapter, book, focus]);

  if (error) {
    return <div className="gdv-banner">{error}</div>;
  }
  if (!index || !meta || !book || !chapter) {
    return <div className="gdv-banner">unrolling the gdv bible…</div>;
  }

  return (
    <div className="gdv-wrap">
      <div className="gdv-banner">
        <strong>the gdv bible</strong>
        currently covers {index.coverage} ({index.chapterCount} / 1,189 chapters, with {index.incoming} incoming).
        kjv base, line by line, text only. pick a book, then a chapter.
      </div>

      <div className="gdv-panel">
        <div className="gdv-tools">
          <input
            value={jump}
            onChange={(e) => setJump(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") onJump();
            }}
            placeholder="jump: genesis 1 or ecclesiastes 2"
            aria-label="jump to book and chapter"
          />
          <button type="button" onClick={onJump}>jump</button>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") void onSearch();
            }}
            placeholder="search the gdv bible"
            aria-label="search the gdv bible"
          />
          <button type="button" onClick={() => void onSearch()}>{searching ? "searching…" : "search"}</button>
          {jumpError ? <p className="gdv-jump-error">{jumpError}</p> : null}
        </div>
      </div>

      {searched && !searching && (
        <div className="gdv-panel">
          <div className="gdv-status">
            {hits.length === 0 ? "no hits in genesis 1 through ecclesiastes 2" : `${hits.length} hit${hits.length === 1 ? "" : "s"} (first 40)`}
          </div>
          {hits.map((h) => (
            <button
              key={`${h.slug}-${h.ch}-${h.verse}`}
              type="button"
              className="gdv-hit"
              onClick={() => openChapter(h.slug, h.ch, h.verse)}
            >
              {h.book} {h.ch}:{h.verse} — {h.text}
            </button>
          ))}
        </div>
      )}

      <div className="gdv-panel">
        <div className="gdv-status">books</div>
        <div className="gdv-books" style={{ marginTop: 8 }}>
          {index.books.map((b) => (
            <button
              key={b.slug}
              type="button"
              aria-pressed={b.slug === meta.slug}
              onClick={() => openChapter(b.slug, b.chapters[0])}
            >
              {b.book}
            </button>
          ))}
        </div>
      </div>

      <div className="gdv-panel">
        <div className="gdv-status">{meta.book} chapters</div>
        <div className="gdv-chapters" style={{ marginTop: 8 }}>
          {meta.chapters.map((n) => (
            <button
              key={n}
              type="button"
              aria-pressed={n === chapter.ch}
              onClick={() => openChapter(meta.slug, n)}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      <div className="gdv-nav">
        <button type="button" disabled={!prev} onClick={() => prev && openChapter(prev.slug, prev.ch)}>
          {prev ? `← ${prev.book} ${prev.ch}` : "← start"}
        </button>
        <button type="button" disabled={!next} onClick={() => next && openChapter(next.slug, next.ch)}>
          {next ? `${next.book} ${next.ch} →` : "ecclesiastes 3 incoming →"}
        </button>
      </div>

      <article className="gdv-reader" ref={readerRef} style={{ scrollMarginTop: 120 }}>
        <h2 style={{ margin: "0 0 6px", fontSize: 26, color: "#4e321a" }}>{meta.book} {chapter.ch}</h2>
        <div className="gdv-status" style={{ marginBottom: 12 }}>({chapter.by})</div>
        {chapter.verses.map((v) => (
          <div
            className={focus && focus.slug === book.slug && focus.ch === chapter.ch && focus.verse === v[0] ? "gdv-verse is-hit" : "gdv-verse"}
            id={"gdv-v-" + v[0]}
            key={v[0]}
            style={{ scrollMarginTop: 120 }}
          >
            <b className="num">{v[0]}</b>
            <div style={{ minWidth: 0, display: "flex", flexDirection: "column", gap: 4 }}>
              <div className="gdv-kjv"><b className="gdv-label">KJV </b>{v[1]}</div>
              <div className="gdv-line"><b className="gdv-label" style={{ color: "#6e1f33" }}>GDV </b>{v[2]}</div>
              {v[3] ? <div className="gdv-note"><b className="gdv-label">hutch note </b>{v[3]}</div> : null}
            </div>
          </div>
        ))}
      </article>

      <div className="gdv-nav">
        <button type="button" disabled={!prev} onClick={() => prev && openChapter(prev.slug, prev.ch)}>
          {prev ? `← ${prev.book} ${prev.ch}` : "← start"}
        </button>
        <button type="button" disabled={!next} onClick={() => next && openChapter(next.slug, next.ch)}>
          {next ? `${next.book} ${next.ch} →` : "ecclesiastes 3 incoming →"}
        </button>
      </div>
    </div>
  );
}
