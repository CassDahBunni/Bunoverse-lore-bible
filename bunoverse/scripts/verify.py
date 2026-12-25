#!/usr/bin/env python3
"""Verify GDV chapters and daily verses match the canvas export word for word."""

from __future__ import annotations

import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
EXPORT = Path("/tmp/lorebible-export")


def unwrap(path: Path) -> str:
    text = path.read_text(encoding="utf-8")
    return text[text.find("import {") : text.rfind("</cursor_untrusted")].rstrip() + "\n"


def eval_js(expr: str, prelude: str = "") -> object:
    tmp = Path("/tmp/verify-eval.js")
    tmp.write_text(prelude + f"process.stdout.write(JSON.stringify({expr}));\n", encoding="utf-8")
    r = subprocess.run(["node", str(tmp)], capture_output=True, text=True)
    if r.returncode != 0:
        raise SystemExit(r.stderr)
    return json.loads(r.stdout)


def source_chapters() -> list[dict]:
    chapters: list[dict] = []
    for part in ["gdv-bible-part1.txt", "gdv-bible-part2.txt", "gdv-bible-part3.txt"]:
        src = unwrap(EXPORT / part)
        m = re.search(
            r"const gdvBible: GdvChapter\[\] = (\[[\s\S]*?\n\]);\nfunction GdvBible",
            src,
        )
        if not m:
            raise SystemExit(f"no gdvBible in {part}")
        chapters.extend(eval_js("gdvBible", "const gdvBible = " + m.group(1) + ";\n"))
    return chapters


def json_chapters() -> list[dict]:
    index = json.loads((ROOT / "public/gdv-bible/index.json").read_text(encoding="utf-8"))
    out: list[dict] = []
    for book in index["books"]:
        data = json.loads((ROOT / "public/gdv-bible" / book["file"]).read_text(encoding="utf-8"))
        for ch in data["chapters"]:
            out.append({"book": data["book"], "ch": ch["ch"], "by": ch["by"], "verses": ch["verses"]})
    return out


def daily_from(src: str) -> list:
    m = re.search(r"const gdv: string\[\]\[\] = (\[[\s\S]*?\n\]);", src)
    if not m:
        raise SystemExit("no daily gdv array")
    return eval_js("gdv", "const gdv = " + m.group(1) + ";\n")


def main() -> None:
    errors: list[str] = []
    src_chs = source_chapters()
    js_chs = json_chapters()

    if len(src_chs) != len(js_chs):
        errors.append(f"chapter count source {len(src_chs)} json {len(js_chs)}")

    seen = set()
    for a, b in zip(src_chs, js_chs):
        key = (a["book"], a["ch"])
        if key in seen:
            errors.append(f"duplicate source chapter {key}")
        seen.add(key)
        if a != b:
            errors.append(f"chapter mismatch {key}")

    if src_chs[0]["book"] != "genesis" or src_chs[0]["ch"] != 1:
        errors.append("first chapter is not genesis 1")
    if src_chs[-1]["book"] != "job" or src_chs[-1]["ch"] != 23:
        errors.append("last chapter is not job 23")

    orig = unwrap(EXPORT / "main-lore-bible.txt")
    lore = (ROOT / "src/lore/LoreBible.tsx").read_text(encoding="utf-8")
    daily_src = daily_from(orig)
    daily_lore = daily_from(lore)
    if daily_src != daily_lore:
        errors.append("daily verses are not verbatim")
    dates = [row[0] for row in daily_lore]
    if len(dates) != len(set(dates)):
        errors.append("duplicate daily verse dates")

    safety = "adults only, start low, never alone, don't mix the bean, binging = chud behavior, kids banned"
    if safety not in lore:
        errors.append("dxbean safety line missing")
    if 'https://cunichat.apps.grok.bot' not in lore:
        errors.append("CUNICHAT_URL missing")
    if "4a4b5826-7428-4751-9fbe-6911ceeb0ae8" not in lore:
        errors.append("DXBEAN link missing")
    if "73676672-3e96-4745-a066-cfd2153afd13" not in lore:
        errors.append("ANTI link missing")
    if "data:image" in lore:
        errors.append("inline data:image still in lore module")

    # every image path referenced by the lore module must exist
    for url in sorted(set(re.findall(r'"/images/[^"]+"', lore))):
        path = ROOT / "public" / url.strip('"').lstrip("/")
        if not path.exists():
            errors.append(f"missing image {url}")

    index = json.loads((ROOT / "public/gdv-bible/index.json").read_text(encoding="utf-8"))
    if index["chapterCount"] != len(src_chs):
        errors.append("index chapterCount mismatch")

    if errors:
        print("VERIFY FAILED")
        for e in errors:
            print(" -", e)
        sys.exit(1)

    print(
        f"VERIFY OK: {len(src_chs)} gdv chapters genesis 1–job 23, "
        f"{len(daily_lore)} daily verses, zero duplicates"
    )


if __name__ == "__main__":
    main()
