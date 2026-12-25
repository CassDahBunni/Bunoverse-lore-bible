import { useEffect, useState } from "react";
import { LoreBible } from "./lore/LoreBible";
import { GdvBible } from "./gdv/GdvBible";
import { gdvHref, loreHref, parseHash, type Route } from "./route";

const BOOKMARK_KEY = "pip-bookmark";

type Bookmark = { hash: string; y: number };

function readBookmark(): Bookmark | null {
  try {
    const raw = localStorage.getItem(BOOKMARK_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Bookmark;
    if (!parsed || typeof parsed.hash !== "string" || typeof parsed.y !== "number") return null;
    return parsed;
  } catch {
    return null;
  }
}

export default function App() {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash));
  const [bookmark, setBookmark] = useState<Bookmark | null>(() => readBookmark());
  const [bookmarkNote, setBookmarkNote] = useState<string>("");

  useEffect(() => {
    const onHash = () => setRoute(parseHash(window.location.hash));
    window.addEventListener("hashchange", onHash);
    if (!window.location.hash) window.location.hash = loreHref();
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    if (route.section === "lore" && route.chapter) {
      const id = route.chapter;
      const go = () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      // retry after lazy images settle so chapter titles stay below the sticky switcher
      window.setTimeout(go, 60);
      window.setTimeout(go, 280);
      window.setTimeout(go, 900);
    } else if (route.section === "lore") {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
    // gdv chapter scrolling is handled by the reader so a shared chapter link lands on the text
    document.title =
      route.section === "gdv" ? "the gdv bible · the bunoverse lore bible" : "the bunoverse lore bible";
  }, [route]);

  return (
    <div className="site-shell">
      <header className="site-switch">
        <h1>{route.section === "gdv" ? "the gdv bible" : "the bunoverse lore bible"}</h1>
        <nav aria-label="bible sections">
          <a href={loreHref()} aria-current={route.section === "lore" ? "page" : undefined}>
            the lore bible
          </a>
          <a href={gdvHref()} aria-current={route.section === "gdv" ? "page" : undefined}>
            the gdv bible
          </a>
        </nav>
      </header>
      <main className="site-main">
        {route.section === "gdv" ? <GdvBible route={route} /> : <LoreBible />}
      </main>
      <div className="pip-bookmark">
        <button
          type="button"
          onClick={() => {
            const next = { hash: window.location.hash || loreHref(), y: window.scrollY };
            localStorage.setItem(BOOKMARK_KEY, JSON.stringify(next));
            setBookmark(next);
            setBookmarkNote("pip tucked a ribbon in this page");
          }}
        >
          tuck a ribbon
        </button>
        <button
          type="button"
          disabled={!bookmark}
          onClick={() => {
            if (!bookmark) return;
            if (window.location.hash !== bookmark.hash) window.location.hash = bookmark.hash;
            window.setTimeout(() => window.scrollTo({ top: bookmark.y, behavior: "smooth" }), 80);
            setBookmarkNote("back to the ribbon");
          }}
        >
          find the ribbon
        </button>
        {bookmarkNote ? <span>{bookmarkNote}</span> : null}
      </div>
    </div>
  );
}
