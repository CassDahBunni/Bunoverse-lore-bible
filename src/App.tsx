import { useEffect, useState } from "react";
import { LoreBible } from "./lore/LoreBible";
import { GdvBible } from "./gdv/GdvBible";
import { gdvHref, loreHref, parseHash, type Route } from "./route";

export default function App() {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash));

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
      route.section === "gdv" ? "the gdv bible · the globdish lore bible" : "the globdish lore bible";
  }, [route]);

  return (
    <div className="site-shell">
      <header className="site-switch">
        <h1>{route.section === "gdv" ? "the gdv bible" : "the globdish lore bible"}</h1>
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
    </div>
  );
}
