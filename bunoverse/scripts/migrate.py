#!/usr/bin/env python3
"""Extract canvas dumps into static images, GDV JSON, and a Vite-ready lore module.

Canon text is copied, never rewritten. Image bytes are decoded from the original
base64 / asset files and written under public/images/.
"""

from __future__ import annotations

import base64
import json
import re
import shutil
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
EXPORT = Path("/tmp/lorebible-export")
PUBLIC = ROOT / "public"
IMAGES = PUBLIC / "images"
GDV_DIR = PUBLIC / "gdv-bible"
SRC = ROOT / "src"


def slugify(key: str) -> str:
    s = re.sub(r"[^a-z0-9]+", "-", key.lower()).strip("-")
    return s or "image"


def unique_slug(key: str, used: dict[str, str]) -> str:
    base = slugify(key)
    slug = base
    n = 2
    while slug in used and used[slug] != key:
        slug = f"{base}-{n}"
        n += 1
    used[slug] = key
    return slug


def extract_record(src: str, name: str) -> list[tuple[str, str]]:
    m = re.search(rf"const {name}: Record<string, string> = \{{([\s\S]*?)\n\}};", src)
    if not m:
        raise SystemExit(f"missing record {name}")
    return re.findall(r'"([^"]+)":\s*"([^"]*)"', m.group(1))


def write_webp(path: Path, data: bytes) -> None:
    if data[:4] != b"RIFF" or data[8:12] != b"WEBP":
        raise SystemExit(f"not a webp: {path}")
    path.write_bytes(data)


def decode_b64(value: str) -> bytes:
    if value.startswith("data:image/"):
        value = value.split(",", 1)[1]
    return base64.b64decode(value)


def lore_source() -> str:
    text = (EXPORT / "main-lore-bible.txt").read_text(encoding="utf-8")
    start = text.find("import {")
    end = text.rfind("</cursor_untrusted")
    if start < 0 or end < 0:
        raise SystemExit("could not unwrap main lore canvas dump")
    return text[start:end].rstrip() + "\n"


def gdv_source(part: str) -> str:
    text = (EXPORT / part).read_text(encoding="utf-8")
    start = text.find("import {")
    end = text.rfind("</cursor_untrusted")
    return text[start:end].rstrip() + "\n"


def eval_gdv_chapters(tsx: str) -> list[dict]:
    m = re.search(
        r"const gdvBible: GdvChapter\[\] = (\[[\s\S]*?\n\]);\nfunction GdvBible",
        tsx,
    )
    if not m:
        raise SystemExit("could not find gdvBible array")
    js = "const gdvBible = " + m.group(1) + ";\nprocess.stdout.write(JSON.stringify(gdvBible));\n"
    tmp = Path("/tmp/eval-gdv-migrate.js")
    tmp.write_text(js, encoding="utf-8")
    r = subprocess.run(["node", str(tmp)], capture_output=True, text=True)
    if r.returncode != 0:
        raise SystemExit(r.stderr)
    return json.loads(r.stdout)


def book_slug(name: str) -> str:
    return name.replace(" ", "-")


def migrate_images(src: str) -> str:
    IMAGES.mkdir(parents=True, exist_ok=True)
    used: dict[str, str] = {}
    key_to_url: dict[str, str] = {}

    # bundled webp files referenced as asset:
    for asset in sorted((EXPORT / "assets").glob("*.webp")):
        dest = IMAGES / asset.name
        shutil.copy2(asset, dest)

    asset_urls = {
        "the mold pit proposal": "/images/mold-pit-proposal.webp",
        "sprout is born": "/images/sprout-is-born.webp",
        "pf-cassie-nov23": "/images/pf-cassie-nov23.webp",
        "pf-sprout": "/images/pf-sprout.webp",
        "gdv-2026-11-24": "/images/gdv-2026-11-24.webp",
        "abound in hope": "/images/gdv-2026-11-24.webp",
    }
    key_to_url.update(asset_urls)

    def save_key(key: str, raw: bytes) -> str:
        if key in key_to_url:
            return key_to_url[key]
        slug = unique_slug(key, used)
        filename = f"{slug}.webp"
        write_webp(IMAGES / filename, raw)
        url = f"/images/{filename}"
        key_to_url[key] = url
        return url

    pf_pairs = extract_record(src, "PF")
    art_pairs = extract_record(src, "art")
    asset_pairs = extract_record(src, "ASSET")

    pf_map: dict[str, str] = {}
    for key, value in pf_pairs:
        pf_map[key] = save_key(key, decode_b64(value))

    art_map: dict[str, str] = {}
    for key, value in art_pairs:
        art_map[key] = save_key(key, decode_b64(value))

    asset_map: dict[str, str] = {}
    for key, value in asset_pairs:
        if value.startswith("asset:"):
            filename = value.split(":", 1)[1]
            asset_map[key] = f"/images/{filename}"
            key_to_url[key] = asset_map[key]
        elif value.startswith("data:image/"):
            asset_map[key] = save_key(key, decode_b64(value))
        else:
            raise SystemExit(f"unknown ASSET value for {key}")

    def record_literal(name: str, mapping: dict[str, str]) -> str:
        lines = [f"const {name}: Record<string, string> = {{"]
        for key, url in mapping.items():
            lines.append(f"  {json.dumps(key)}: {json.dumps(url)},")
        lines.append("};")
        return "\n".join(lines)

    src = re.sub(
        r"const PF: Record<string, string> = \{[\s\S]*?\n\};",
        record_literal("PF", pf_map),
        src,
        count=1,
    )
    src = re.sub(
        r"const art: Record<string, string> = \{[\s\S]*?\n\};",
        record_literal("art", art_map),
        src,
        count=1,
    )
    src = re.sub(
        r"const ASSET: Record<string, string> = \{[\s\S]*?\n\};",
        record_literal("ASSET", asset_map),
        src,
        count=1,
    )

    src = src.replace(
        'const src = (key: string): string => ASSET[key] || ("data:image/webp;base64," + (PF[key] || art[key] || ""));',
        "const src = (key: string): string => ASSET[key] || PF[key] || art[key] || \"\";",
    )

    # every image is now a normal static file
    lore_img = '''function LoreImg({ k, alt, style }: { k: string; alt: string; style?: CSSProperties }) {
  const href = src(k);
  if (!href) return null;
  return <img src={href} alt={alt} style={style} loading="lazy" decoding="async" />;
}'''
    src = re.sub(
        r"function LoreImg\(\{ k, alt, style \}: \{ k: string; alt: string; style\?: CSSProperties \}\) \{[\s\S]*?\n\}",
        lore_img,
        src,
        count=1,
    )

    manifest = {
        "images": key_to_url,
        "files": sorted(p.name for p in IMAGES.glob("*")),
    }
    (IMAGES / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    print(f"wrote {len(list(IMAGES.glob('*.webp')))} webp files")
    return src


def migrate_lore_module(src: str) -> None:
    src = src.replace(
        'import { Page, useState, useEffect, useGrokTheme, Image } from "grok/canvas";\n'
        'import type { CSSProperties, ReactNode, MouseEvent, KeyboardEvent } from "grok/canvas";\n',
        'import { useState, useEffect } from "react";\n'
        'import type { CSSProperties, ReactNode, MouseEvent, KeyboardEvent } from "react";\n'
        'import { useGrokTheme } from "./canvas-compat";\n',
    )

    # chapter 9 now opens the built-in gdv bible section
    old_ch9 = '''        <Note tone="info" lead="moved house">{"the gdv bible got too thicc for one page. it lives here now: genesis to the latest chapter, kjv base, line by line, text only. "}<a href={GDV_BIBLE_URL} target="_blank" rel="noopener noreferrer" style={{ color: P.wine, fontWeight: 700 }}>{"open the gdv bible →"}</a>{" · "}<a href={GDV_BIBLE_URL_2} target="_blank" rel="noopener noreferrer" style={{ color: P.wine, fontWeight: 700 }}>{"part 2 →"}</a>{" · "}<a href={GDV_BIBLE_URL_3} target="_blank" rel="noopener noreferrer" style={{ color: P.wine, fontWeight: 700 }}>{"part 3 →"}</a></Note>'''
    new_ch9 = '''        <Note tone="info" lead="moved house">{"the gdv bible got too thicc for one page. it lives here now: genesis to the latest chapter, kjv base, line by line, text only. "}<a href="#/gdv/genesis/1" style={{ color: P.wine, fontWeight: 700 }}>{"open the gdv bible →"}</a>{" · "}<a href="#/gdv/deuteronomy/31" style={{ color: P.wine, fontWeight: 700 }}>{"part 2 →"}</a>{" · "}<a href="#/gdv/1-chronicles/21" style={{ color: P.wine, fontWeight: 700 }}>{"part 3 →"}</a></Note>'''
    if old_ch9 not in src:
        raise SystemExit("chapter 9 block not found for rewrite")
    src = src.replace(old_ch9, new_ch9)

    src = src.replace(
        'const GDV_BIBLE_URL = "https://cursor.com/canvas/store-21cb2bcc-f22d-4572-9f79-729b79739cee/dbefb094-a5ad-4be8-a76e-1ecbe36a1cf7";\n'
        'const GDV_BIBLE_URL_2 = "https://cursor.com/canvas/store-21cb2bcc-f22d-4572-9f79-729b79739cee/eae16a88-426f-44a3-8977-f567c81518fb";\n'
        'const GDV_BIBLE_URL_3 = "https://cursor.com/canvas/store-21cb2bcc-f22d-4572-9f79-729b79739cee/f1ebea21-dc57-4b69-a834-b898972eaeaa";\n',
        "",
    )

    src = src.replace("export default function App() {", "export function LoreBible() {")
    src = src.replace(
        """  const jump = (id: string): void => {
    if (id in open) setOpen({ ...open, [id]: true });
    window.setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 40);
  };""",
        """  const jump = (id: string): void => {
    if (id in open) setOpen({ ...open, [id]: true });
    const next = "#/lore/" + id;
    if (window.location.hash !== next) window.location.hash = next;
    window.setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 40);
  };""",
    )

    # unwrap the canvas Page chrome; the site shell owns the document title
    src = re.sub(
        r"    <Page\n      title=\"the globdish lore bible\"\n      summary=\{?\"[\s\S]*?\"\}?\n      width=\"wide\"\n    >\n",
        "    <>\n",
        src,
        count=1,
    )
    # the dump may keep summary on one long line
    if "<Page" in src:
        src = re.sub(
            r"    <Page[\s\S]*?width=\"wide\"\n    >\n",
            "    <>\n",
            src,
            count=1,
        )
    src = src.replace("    </Page>\n", "    </>\n")

    # keep the original canvas page summary on the lore bible itself
    needle = '<Frontispiece flakes={flakes} onFlakes={() => setFlakes(!flakes)} onJump={jump} onRandom={() => setProfile(Math.floor(Math.random() * chars.length))} onMascot={() => setProfile(4)} />'
    summary = '<Note tone="info" lead="the lore keeper">{"the lore keeper is born stewin for cassie to sip. the globdish lore bible is just the lore nuggets: canon, characters, factions, ranks, court orders and art, built only from memory and the old tracker (now cunichat). anything shaky says unconfirmed. cunichat, the anti-cuni bible and the dxbean cult each live in their own mini book, linked below and wherever the lore mentions them. lore last updated Nov 1 2026, 8:24 PM PT."}</Note>'
    if needle not in src:
        raise SystemExit("frontispiece line missing")
    src = src.replace(needle, needle + "\n      " + summary, 1)

    if "grok/canvas" in src or "<Page" in src or "data:image" in src:
        raise SystemExit("lore module still has canvas or inline image leftovers")

    out = SRC / "lore" / "LoreBible.tsx"
    out.parent.mkdir(parents=True, exist_ok=True)
    header = "// migrated from the globdish lore bible canvas. canon text is unchanged.\n"
    out.write_text(header + src, encoding="utf-8")
    print(f"wrote {out} ({out.stat().st_size} bytes)")


def migrate_gdv() -> None:
    GDV_DIR.mkdir(parents=True, exist_ok=True)
    chapters: list[dict] = []
    for part in ["gdv-bible-part1.txt", "gdv-bible-part2.txt", "gdv-bible-part3.txt"]:
        chapters.extend(eval_gdv_chapters(gdv_source(part)))

    seen: set[tuple[str, int]] = set()
    books: list[dict] = []
    by_book: dict[str, list[dict]] = {}
    order: list[str] = []
    for ch in chapters:
        key = (ch["book"], ch["ch"])
        if key in seen:
            raise SystemExit(f"duplicate chapter {key}")
        seen.add(key)
        if ch["book"] not in by_book:
            by_book[ch["book"]] = []
            order.append(ch["book"])
        by_book[ch["book"]].append(
            {"ch": ch["ch"], "by": ch["by"], "verses": ch["verses"]}
        )

    for book in order:
        slug = book_slug(book)
        payload = {"book": book, "slug": slug, "chapters": by_book[book]}
        (GDV_DIR / f"{slug}.json").write_text(
            json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
        )
        books.append(
            {
                "book": book,
                "slug": slug,
                "chapters": [c["ch"] for c in by_book[book]],
                "file": f"{slug}.json",
            }
        )

    index = {
        "title": "the gdv bible",
        "coverage": "genesis 1 through psalms 150",
        "chapterCount": len(chapters),
        "first": {"book": chapters[0]["book"], "ch": chapters[0]["ch"]},
        "last": {"book": chapters[-1]["book"], "ch": chapters[-1]["ch"]},
        "incoming": "proverbs 1 through revelation",
        "books": books,
    }
    (GDV_DIR / "index.json").write_text(
        json.dumps(index, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    print(f"wrote {len(chapters)} gdv chapters across {len(books)} books")


def main() -> None:
    if not EXPORT.exists():
        raise SystemExit(f"missing export at {EXPORT}")
    SRC.mkdir(parents=True, exist_ok=True)
    src = lore_source()
    src = migrate_images(src)
    migrate_lore_module(src)
    migrate_gdv()


if __name__ == "__main__":
    main()
