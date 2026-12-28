import { useEffect, useMemo, useRef, useState } from "react";
import { outerHref, type Route } from "../route";

type VerseId = number | string;
type Verse = [VerseId, string, string, string];
type Chapter = { ch: number; by: string; verses: Verse[] };
type BookFile = {
  book: string;
  slug: string;
  sourceLabel: string;
  chapters: Chapter[];
};
type BookMeta = {
  book: string;
  slug: string;
  chapters: number[];
  file: string;
  verses: number;
  source: string;
};
type Shelf = {
  id: string;
  title: string;
  status: string;
  books: BookMeta[];
};
type IndexFile = {
  title: string;
  banner: string;
  chapterCount: number;
  verseCount: number;
  canonNote: string;
  shelves: Shelf[];
};

const LAMP_KEY = "pip-cave-lamp";
const cache = new Map<string, BookFile>();

const BOOK_ALIAS: Record<string, string> = {
  enoch: "1-enoch",
  "1 enoch": "1-enoch",
  "1enoch": "1-enoch",
  giants: "book-of-giants",
  "book of giants": "book-of-giants",
  "the book of giants": "book-of-giants",
};

const SHELF_COPY: Record<string, string> = {
  apocrypha:
    "coming later: Tobit, Judith, Wisdom of Solomon, Sirach, Baruch, 1 & 2 Maccabees, Additions to Esther & Daniel.",
  apostolic:
    "coming later: Didache, 1 Clement, Epistle of Barnabas, Shepherd of Hermas.",
};

function readLamp(): boolean {
  try {
    return localStorage.getItem(LAMP_KEY) === "lit";
  } catch {
    return false;
  }
}

function resolveBook(books: BookMeta[], raw: string): BookMeta | undefined {
  const q = raw.trim().toLowerCase().replace(/-/g, " ");
  const slug = BOOK_ALIAS[q] || BOOK_ALIAS[q.replace(/\s+/g, "")] || q.replace(/\s+/g, "-");
  return books.find((b) => b.book === q || b.slug === slug);
}

async function loadIndex(): Promise<IndexFile> {
  const res = await fetch("/outer-scrolls/index.json");
  if (!res.ok) throw new Error("could not load the outer scrolls index");
  return res.json();
}

async function loadBook(file: string): Promise<BookFile> {
  const hit = cache.get(file);
  if (hit) return hit;
  const res = await fetch(`/outer-scrolls/${file}`);
  if (!res.ok) throw new Error("could not load " + file);
  const data = (await res.json()) as BookFile;
  cache.set(file, data);
  return data;
}

function verseKey(id: VerseId): string {
  return String(id);
}

export function OuterScrolls({ route }: { route: Extract<Route, { section: "outer-scrolls" }> }) {
  const [index, setIndex] = useState<IndexFile | null>(null);
  const [book, setBook] = useState<BookFile | null>(null);
  const [error, setError] = useState<string>("");
  const [jump, setJump] = useState<string>("");
  const [query, setQuery] = useState<string>("");
  const [hits, setHits] = useState<{ book: string; slug: string; ch: number; verse: VerseId; text: string }[]>([]);
  const [searching, setSearching] = useState<boolean>(false);
  const [searched, setSearched] = useState<boolean>(false);
  const [jumpError, setJumpError] = useState<string>("");
  const [focus, setFocus] = useState<{ slug: string; ch: number; verse: VerseId } | null>(null);
  const [lampLit, setLampLit] = useState<boolean>(() => readLamp());
  const [lampNote, setLampNote] = useState<string>("");
  const readerRef = useRef<HTMLElement | null>(null);

  const liveBooks = useMemo(() => index?.shelves.flatMap((shelf) => shelf.books) ?? [], [index]);
  const requested = route.book || "";
  const shelfOnly = requested === "apocrypha" || requested === "apostolic" || requested === "dead-sea" || !requested;
  const slug = shelfOnly ? "" : requested;
  const chNum = route.ch || 1;

  useEffect(() => {
    loadIndex()
      .then(setIndex)
      .catch((err: Error) => setError(err.message));
  }, []);

  const meta = liveBooks.find((b) => b.slug === slug);

  useEffect(() => {
    if (!meta) {
      setBook(null);
      return;
    }
    let live = true;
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
    return liveBooks.flatMap((b) => b.chapters.map((ch) => ({ slug: b.slug, book: b.book, ch })));
  }, [liveBooks]);

  const here = flat.findIndex((e) => e.slug === (meta?.slug || slug) && e.ch === (chapter?.ch || chNum));
  const prev = here > 0 ? flat[here - 1] : null;
  const next = here >= 0 && here < flat.length - 1 ? flat[here + 1] : null;

  const activeShelf =
    requested === "apocrypha" || requested === "apostolic"
      ? requested
      : "dead-sea";

  function openShelf(id: string) {
    setHits([]);
    setSearched(false);
    setJumpError("");
    window.location.hash = id === "dead-sea" ? outerHref() : outerHref(id);
  }

  function openChapter(bookSlug: string, ch: number, verse?: VerseId) {
    setHits([]);
    setSearched(false);
    setJumpError("");
    setFocus(verse !== undefined ? { slug: bookSlug, ch, verse } : null);
    if ((route.book || "") === bookSlug && (route.ch || 1) === ch) {
      const el = verse !== undefined ? document.getElementById("outer-v-" + verseKey(verse)) : readerRef.current;
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    window.location.hash = outerHref(bookSlug, ch);
  }

  function onJump() {
    const q = jump.trim().toLowerCase();
    if (!q || !index) return;
    const m = q.match(/^(.+?)\s+(\d+)$/);
    if (m) {
      const found = resolveBook(liveBooks, m[1]);
      if (found && found.chapters.includes(Number(m[2]))) {
        openChapter(found.slug, Number(m[2]));
        return;
      }
      setJumpError("couldn't find that outer scroll chapter. try 1 enoch 1 or book of giants 8");
      return;
    }
    const bookOnly = resolveBook(liveBooks, q);
    if (bookOnly) {
      openChapter(bookOnly.slug, bookOnly.chapters[0]);
      return;
    }
    setJumpError("couldn't find that outer scroll. try 1 enoch or the book of giants");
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
    const found: { book: string; slug: string; ch: number; verse: VerseId; text: string }[] = [];
    try {
      // search stays inside the outer scrolls; the 66-book canon has its own search
      for (const b of liveBooks) {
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

  function toggleLamp() {
    const nextLit = !lampLit;
    setLampLit(nextLit);
    try {
      localStorage.setItem(LAMP_KEY, nextLit ? "lit" : "dim");
    } catch {
      // private mode can refuse storage; the lamp still works for this visit
    }
    setLampNote(nextLit ? "pip lit the cave lamp" : "pip dimmed the cave lamp");
  }

  useEffect(() => {
    setFocus((prevFocus) => (prevFocus && prevFocus.slug === slug && prevFocus.ch === chNum ? prevFocus : null));
  }, [slug, chNum]);

  useEffect(() => {
    if (!chapter || !book) return;
    const match = focus && focus.slug === book.slug && focus.ch === chapter.ch;
    const verseEl = match ? document.getElementById("outer-v-" + verseKey(focus.verse)) : null;
    const target = verseEl || readerRef.current;
    const timer = window.setTimeout(() => {
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 0);
    return () => window.clearTimeout(timer);
  }, [chapter, book, focus]);

  if (error) {
    return <div className="outer-banner">{error}</div>;
  }
  if (!index) {
    return <div className="outer-banner">unrolling the outer scrolls…</div>;
  }

  const reading = Boolean(meta && book && chapter);
  const sourceLabel = book?.sourceLabel || "src";

  return (
    <div className={lampLit ? "outer-wrap lamp-lit" : "outer-wrap"}>
      <div className="outer-banner">
        <div className="outer-stars" aria-hidden="true">✦ · ✧ · ✦ · · ✧</div>
        <strong>The Outer Scrolls</strong>
        <p className="outer-canon-line">Historical & Deuterocanonical — background reading & historical context, not equal Scripture.</p>
        <p>
          later Gnostic gospels, like Thomas and Judas, are left out so this shelf stays aligned with historic Christianity.
          these books stay off the 66-book kjv canon and are not counted in the 660 / 1,189 chapters.
        </p>
        <div className="outer-lamp">
          <button type="button" onClick={toggleLamp} aria-pressed={lampLit}>
            {lampLit ? "dim the cave lamp" : "light the cave lamp"}
          </button>
          {lampNote ? <span>{lampNote}</span> : <span>pip keeps a small lamp here for the torn lines</span>}
        </div>
      </div>

      <div className="outer-panel">
        <div className="outer-status">shelves</div>
        <div className="outer-shelves" role="tablist" aria-label="outer scrolls shelves">
          {index.shelves.map((shelf) => (
            <button
              key={shelf.id}
              type="button"
              role="tab"
              aria-selected={activeShelf === shelf.id}
              onClick={() => openShelf(shelf.id)}
            >
              {shelf.title}
              {shelf.status === "live" ? " · live now" : " · coming later"}
            </button>
          ))}
        </div>
      </div>

      {activeShelf === "dead-sea" ? (
        <div className="outer-panel">
          <div className="outer-status">Dead Sea Scrolls & Second Temple · 2 books, 116 chapters, 1,495 verses</div>
          <div className="outer-books">
            {liveBooks.map((b) => (
              <button
                key={b.slug}
                type="button"
                aria-pressed={b.slug === meta?.slug}
                onClick={() => openChapter(b.slug, b.chapters[0])}
              >
                {b.book}
              </button>
            ))}
          </div>
          <p className="outer-soon">coming soon on this shelf: Jubilees, Psalms of Solomon, and a future Tod Temple Scroll tie-in.</p>
          <p className="outer-source-note">
            1 Enoch follows R.H. Charles 1917. The Book of Giants follows the Abegg, Bowley, and Cook English translation across Qumran manuscripts 1Q23, 1Q24, 2Q26, 4Q203, 4Q530–533, and 6Q8. […] marks a genuine manuscript lacuna.
          </p>
        </div>
      ) : (
        <div className="outer-panel">
          <div className="outer-status">{index.shelves.find((s) => s.id === activeShelf)?.title}</div>
          <p className="outer-soon">{SHELF_COPY[activeShelf]}</p>
        </div>
      )}

      <div className="outer-panel">
        <div className="outer-tools">
          <input
            value={jump}
            onChange={(e) => setJump(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") onJump();
            }}
            placeholder="jump: 1 enoch 1 or book of giants 8"
            aria-label="jump to an outer scroll chapter"
          />
          <button type="button" onClick={onJump}>jump</button>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") void onSearch();
            }}
            placeholder="search the outer scrolls"
            aria-label="search the outer scrolls"
          />
          <button type="button" onClick={() => void onSearch()}>{searching ? "searching…" : "search"}</button>
          {jumpError ? <p className="outer-jump-error">{jumpError}</p> : null}
        </div>
      </div>

      {searched && !searching && (
        <div className="outer-panel">
          <div className="outer-status">
            {hits.length === 0 ? "no hits in the outer scrolls" : `${hits.length} hit${hits.length === 1 ? "" : "s"} (first 40)`}
          </div>
          {hits.map((h) => (
            <button
              key={`${h.slug}-${h.ch}-${verseKey(h.verse)}`}
              type="button"
              className="outer-hit"
              onClick={() => openChapter(h.slug, h.ch, h.verse)}
            >
              {h.book} {h.ch}:{verseKey(h.verse)} — {h.text}
            </button>
          ))}
        </div>
      )}

      {reading && meta && book && chapter ? (
        <>
          <div className="outer-panel">
            <div className="outer-status">{meta.book} chapters · {meta.source}</div>
            <div className="outer-chapters">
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

          <div className="outer-nav">
            <button type="button" disabled={!prev} onClick={() => prev && openChapter(prev.slug, prev.ch)}>
              {prev ? `← ${prev.book} ${prev.ch}` : "← start"}
            </button>
            <button type="button" disabled={!next} onClick={() => next && openChapter(next.slug, next.ch)}>
              {next ? `${next.book} ${next.ch} →` : "end of this shelf →"}
            </button>
          </div>

          <article className="outer-reader" ref={readerRef}>
            <div className="outer-seal" aria-hidden="true">cave seal</div>
            <h2>{meta.book} {chapter.ch}</h2>
            <div className="outer-status">({chapter.by})</div>
            {chapter.verses.map((v) => (
              <div
                className={focus && focus.slug === book.slug && focus.ch === chapter.ch && verseKey(focus.verse) === verseKey(v[0]) ? "outer-verse is-hit" : "outer-verse"}
                id={"outer-v-" + verseKey(v[0])}
                key={verseKey(v[0])}
              >
                <b className="num">{verseKey(v[0])}</b>
                <div className="outer-verse-body">
                  <div className="outer-src"><b className="outer-label">{sourceLabel} </b>{v[1]}</div>
                  <div className="outer-line"><b className="outer-label">GDV </b>{v[2]}</div>
                  {v[3] ? <div className="outer-note"><b className="outer-label">study note </b>{v[3]}</div> : null}
                </div>
              </div>
            ))}
          </article>

          <div className="outer-nav">
            <button type="button" disabled={!prev} onClick={() => prev && openChapter(prev.slug, prev.ch)}>
              {prev ? `← ${prev.book} ${prev.ch}` : "← start"}
            </button>
            <button type="button" disabled={!next} onClick={() => next && openChapter(next.slug, next.ch)}>
              {next ? `${next.book} ${next.ch} →` : "end of this shelf →"}
            </button>
          </div>
        </>
      ) : (
        <div className="outer-panel">
          <p className="outer-soon">pick a live book on the Dead Sea Scrolls shelf to open a chapter. the other shelves are still being copied.</p>
        </div>
      )}
    </div>
  );
}
