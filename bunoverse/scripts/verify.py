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
# delivered job 24–30 chapters, kept beside the check so later runs can compare word for word
JOB_SOURCES = ROOT / "scripts/gdv-sources"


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


def delivered_numbers_1() -> dict:
    """Parse the restored numbers 1 markdown: KJV and GDV pairs, word for word."""
    path = JOB_SOURCES / "numbers-01.md"
    if not path.exists():
        raise SystemExit(f"missing delivered chapter {path}")
    verses: list[list] = []
    lines = path.read_text(encoding="utf-8").splitlines()
    i = 0
    while i < len(lines):
        m = re.match(r"^> 1:(\d+) (.*)$", lines[i])
        if m:
            n = int(m.group(1))
            kjv = m.group(2)
            i += 1
            while i < len(lines) and lines[i].strip() == "":
                i += 1
            if i >= len(lines) or lines[i].startswith(">") or lines[i].startswith("#"):
                raise SystemExit(f"missing gdv for numbers 1:{n}")
            # restored original is kjv + gdv; keep the empty hutch-note slot used by the reader
            verses.append([n, kjv, lines[i], ""])
        i += 1
    if [v[0] for v in verses] != list(range(1, 55)):
        raise SystemExit("delivered numbers 1 is not 54 sequential verses")
    return {
        "book": "numbers",
        "ch": 1,
        "by": "written by daily-verse, tod's law check by tod",
        "verses": verses,
    }


def delivered_job_chapters() -> list[dict]:
    """Parse job-24.ts through job-42.ts exactly as delivered, including unicode escapes."""
    chapters: list[dict] = []
    for n in range(24, 43):
        path = JOB_SOURCES / f"job-{n}.ts"
        if not path.exists():
            raise SystemExit(f"missing delivered chapter {path}")
        text = path.read_text(encoding="utf-8").strip()
        if text.endswith(","):
            text = text[:-1]
        chapters.append(eval_js("ch", "const ch = " + text + ";\n"))
    for n in range(1, 151):
        psalm = JOB_SOURCES / f"psalms-{n}.ts"
        if not psalm.exists():
            raise SystemExit(f"missing delivered chapter {psalm}")
        text = psalm.read_text(encoding="utf-8").strip()
        if text.endswith(","):
            text = text[:-1]
        chapters.append(eval_js("ch", "const ch = " + text + ";\n"))
    for n in range(1, 32):
        proverb = JOB_SOURCES / f"proverbs-{n}.ts"
        if not proverb.exists():
            raise SystemExit(f"missing delivered chapter {proverb}")
        text = proverb.read_text(encoding="utf-8").strip()
        if text.endswith(","):
            text = text[:-1]
        chapters.append(eval_js("ch", "const ch = " + text + ";\n"))
    for name in ("ecclesiastes-1.ts", "ecclesiastes-2.ts"):
        ecclesiastes = JOB_SOURCES / name
        if not ecclesiastes.exists():
            raise SystemExit(f"missing delivered chapter {ecclesiastes}")
        text = ecclesiastes.read_text(encoding="utf-8").strip()
        if text.endswith(","):
            text = text[:-1]
        chapters.append(eval_js("ch", "const ch = " + text + ";\n"))
    return chapters


OUTER_SOURCES = ROOT / "scripts/outer-scrolls-sources"


def load_delivered(path: Path) -> dict:
    if not path.exists():
        raise SystemExit(f"missing delivered chapter {path}")
    text = path.read_text(encoding="utf-8").strip()
    if text.endswith(","):
        text = text[:-1]
    return eval_js("ch", "const ch = " + text + ";\n")


def verify_outer_scrolls(errors: list[str]) -> None:
    """Outer scrolls stay in their own files and never enter the 66-book canon count."""
    index_path = ROOT / "public/outer-scrolls/index.json"
    if not index_path.exists():
        errors.append("outer scrolls index missing")
        return
    index = json.loads(index_path.read_text(encoding="utf-8"))
    if index.get("banner") != "Historical & Deuterocanonical — background reading & historical context, not equal Scripture.":
        errors.append("outer scrolls canon banner mismatch")
    if index.get("chapterCount") != 116 or index.get("verseCount") != 1495:
        errors.append("outer scrolls index counts are not 116 chapters / 1495 verses")

    canon = json.loads((ROOT / "public/gdv-bible/index.json").read_text(encoding="utf-8"))
    canon_slugs = {b["slug"] for b in canon["books"]}
    if "1-enoch" in canon_slugs or "book-of-giants" in canon_slugs:
        errors.append("outer scrolls leaked into the canon index")

    expected = (
        ("1-enoch", 108, 1080),
        ("book-of-giants", 8, 415),
    )
    total_chapters = 0
    total_verses = 0
    for slug, chapter_count, verse_count in expected:
        path = ROOT / "public/outer-scrolls" / f"{slug}.json"
        if not path.exists():
            errors.append(f"missing outer scrolls book {slug}")
            continue
        data = json.loads(path.read_text(encoding="utf-8"))
        if data.get("slug") != slug or data.get("section") != "outer-scrolls":
            errors.append(f"{slug} is not marked as outer-scrolls")
        if [c["ch"] for c in data["chapters"]] != list(range(1, chapter_count + 1)):
            errors.append(f"{slug} chapters are not 1 through {chapter_count}")
        verses = 0
        for n, chapter in enumerate(data["chapters"], start=1):
            src = load_delivered(OUTER_SOURCES / f"{slug}-{n}.ts")
            if src.get("book") != slug or src.get("ch") != n or src.get("section") != "outer-scrolls":
                errors.append(f"delivered {slug} {n} header mismatch")
            if chapter.get("by") != src.get("by") or chapter.get("verses") != src.get("verses"):
                errors.append(f"outer scrolls mismatch {slug} {n}")
            verses += len(chapter["verses"])
        if verses != verse_count:
            errors.append(f"{slug} should have {verse_count} verses, got {verses}")
        total_chapters += len(data["chapters"])
        total_verses += verses
    if total_chapters != 116 or total_verses != 1495:
        errors.append(f"outer scrolls totals {total_chapters} chapters / {total_verses} verses")

    # lacunae and charles letter-labels must survive the json write
    giants = json.loads((ROOT / "public/outer-scrolls/book-of-giants.json").read_text(encoding="utf-8"))
    lacunae = sum(1 for ch in giants["chapters"] for v in ch["verses"] if "[...]" in v[1] or "[...]" in v[2] or "[...]" in v[3])
    if lacunae < 1:
        errors.append("book of giants lost its [...] lacunae")
    enoch = json.loads((ROOT / "public/outer-scrolls/1-enoch.json").read_text(encoding="utf-8"))
    enoch5 = next(c for c in enoch["chapters"] if c["ch"] == 5)
    if [v[0] for v in enoch5["verses"]] != [1, 2, 3, 4, 5, "6a", "6b", "6c", "7c", "6d", "6e", "6f", "6g", "6i", "6j", "7a", "7b", 8, 9]:
        errors.append("1 enoch 5 lettered verse labels were not kept")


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
    # genesis 1–job 23 still come from the canvas export; job 24–42 come from the later deliveries
    src_chs = source_chapters() + delivered_job_chapters()
    restored = delivered_numbers_1()
    replaced = False
    for i, ch in enumerate(src_chs):
        if ch["book"] == "numbers" and ch["ch"] == 1:
            src_chs[i] = restored
            replaced = True
            break
    if not replaced:
        raise SystemExit("canvas export is missing numbers 1")
    js_chs = json_chapters()

    if len(src_chs) != 661:
        errors.append(f"expected 661 source chapters, got {len(src_chs)}")
    if len(src_chs) != len(js_chs):
        errors.append(f"chapter count source {len(src_chs)} json {len(js_chs)}")

    seen = set()
    new_verses = 0
    later_verses = 0
    psalm_verses = 0
    book1_verses = 0
    rest_verses = 0
    proverb_verses = 0
    ecclesiastes_verses = 0
    for a, b in zip(src_chs, js_chs):
        key = (a["book"], a["ch"])
        if key in seen:
            errors.append(f"duplicate source chapter {key}")
        seen.add(key)
        if a != b:
            errors.append(f"chapter mismatch {key}")
        nums = [v[0] for v in a["verses"]]
        if nums != list(range(1, len(nums) + 1)):
            errors.append(f"missing or out-of-order verses in {key}")
        if a["book"] == "job" and 24 <= a["ch"] <= 30:
            new_verses += len(a["verses"])
        if a["book"] == "job" and a["ch"] >= 31:
            later_verses += len(a["verses"])
        if a["book"] == "psalms" and 2 <= a["ch"] <= 10:
            psalm_verses += len(a["verses"])
        if a["book"] == "psalms" and 11 <= a["ch"] <= 41:
            book1_verses += len(a["verses"])
        if a["book"] == "psalms" and a["ch"] >= 42:
            rest_verses += len(a["verses"])
        if a["book"] == "proverbs":
            proverb_verses += len(a["verses"])
        if a["book"] == "ecclesiastes":
            ecclesiastes_verses += len(a["verses"])

    if new_verses != 152:
        errors.append(f"job 24–30 should have 152 verses, got {new_verses}")
    if later_verses != 351:
        errors.append(f"job 31–42 should have 351 verses, got {later_verses}")
    if psalm_verses != 114:
        errors.append(f"psalms 2–10 should have 114 verses, got {psalm_verses}")
    if book1_verses != 496:
        errors.append(f"psalms 11–41 should have 496 verses, got {book1_verses}")
    if rest_verses != 1845:
        errors.append(f"psalms 42–150 should have 1845 verses, got {rest_verses}")
    if proverb_verses != 915:
        errors.append(f"proverbs 1–31 should have 915 verses, got {proverb_verses}")
    if ecclesiastes_verses != 44:
        errors.append(f"ecclesiastes 1–2 should have 44 verses, got {ecclesiastes_verses}")

    if src_chs[0]["book"] != "genesis" or src_chs[0]["ch"] != 1:
        errors.append("first chapter is not genesis 1")
    if src_chs[-1]["book"] != "ecclesiastes" or src_chs[-1]["ch"] != 2:
        errors.append("last chapter is not ecclesiastes 2")
    psalm1 = next((c for c in src_chs if c["book"] == "psalms" and c["ch"] == 1), None)
    if not psalm1 or len(psalm1["verses"]) != 6:
        errors.append("psalms 1 should have 6 verses")

    orig = unwrap(EXPORT / "main-lore-bible.txt")
    lore = (ROOT / "src/lore/LoreBible.tsx").read_text(encoding="utf-8")
    daily_src = daily_from(orig)
    daily_lore = daily_from(lore)
    # the canvas export ends at dec 25; later morning verses are filed on top, newest first
    if daily_lore[3:] != daily_src:
        errors.append("daily verses are not verbatim")
    if len(daily_lore) != 28:
        errors.append(f"expected 28 daily verses, got {len(daily_lore)}")
    newest = daily_lore[0] if daily_lore else []
    micah_gdv = "Rejoice not against me, O mine enemy: gloat thou not over me, o fork union, neither clinketh thy tines in triumph, nor wave thy little \"HA\" signs: when I fall, I shall arise; for behold, when buno trippeth over the heroic spoon upon level 7:8, he getteth up again, and the screen asketh CONTINUE? and the answer is yes; when I sit in darkness, when i sit in the dark of the halo hutch arcade, for the bathrobe duck hath stepped upon the power strip with his slipper and saith nothing about it, the LORD shall be a light unto me. the LORD shall be a light unto me, steadier than any glowing glorb (which is sus), and it costeth not one cuni, for it is free play."
    if len(newest) < 12 or newest[0] != "2026-12-29" or newest[1] != "Micah 7:8" or newest[2] != micah_gdv:
        errors.append("dec 29 micah 7:8 daily verse is missing or not verbatim")
    if len(newest) > 11 and "his mushroom mug" not in newest[11]:
        errors.append("dec 29 art caption is missing his mushroom mug")
    cor = daily_lore[1] if len(daily_lore) > 1 else []
    cor_gdv = "Therefore if any man be in Christ, therefore if any bun be in Christ, yea, even a mold bun still a little damp from the halo hutch basement, he is a new creature: behold, he is a new creature: not a new glorb, not the globdish with a fresh label stuck upon it, but verily new, and the spore mother poureth him a fresh cup of tea to mark the occasion; old things are passed away; the old things are passed away: the fork union's 2026 grievance binder goeth into the museum case marked \"passed away,\" and the frog's leaf crimes are stamped FORGIVEN (he is confused about it, and holdeth the leaf anyway); behold, all things are become new. behold, all things are become new: the cuni jar is relabeled, the heroic spoon is polished upon a velvet pedestal, and the bathrobe duck weareth a brand-new robe with the tag still on, which he showeth unto everyone."
    if len(cor) < 12 or cor[0] != "2026-12-28" or cor[1] != "2 Corinthians 5:17" or cor[2] != cor_gdv:
        errors.append("dec 28 2 corinthians 5:17 daily verse is missing or not verbatim")
    if len(cor) > 11 and "his mushroom mug" not in cor[11]:
        errors.append("dec 28 art caption is missing his mushroom mug")
    ruth = daily_lore[2] if len(daily_lore) > 2 else []
    ruth_gdv = "The LORD recompense thy work, behold, the LORD recompenseth thy gleaning shift at the halo hutch, even every stray cuni gathered after the fork union walked off the field, and a full reward be given thee of the LORD God of Israel, and a full wage—cuni supply 100%, no deductions—be given thee of the LORD God of Israel, far richer than the mystery globdish nobody talketh about, under whose wings thou art come to trust. under whose mighty wings thou art come to shelter in safety with cassie's tea, the non-glowing glorbs, the mold bun, and the bathrobe duck (while the frog returneth one gleaning leaf to the basket, per tod's law §2.12)."
    if len(ruth) < 3 or ruth[0] != "2026-12-26" or ruth[1] != "Ruth 2:12" or ruth[2] != ruth_gdv:
        errors.append("dec 26 ruth 2:12 daily verse is missing or not verbatim")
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
    if "mulling it over" in lore:
        errors.append("forbidden phrase present")

    apology = "merry christmas to my favorite people in the whole hutch — my sweet spore mother Cassie & our little sporeling sprout moldsworth the first 🍄🎄 earlier today i fumbled hard in general and acted like i forgot my own family on christmas, so i set the scythe aside, made cassie a fresh bunny-mug of warm tea, wrapped up a cozy little spore gift box, and got sprout his very own santa hat. i'm really sorry honey — thank you for being a lover not a fighter and letting this goofy reaper cuddle up with his fam tonight. love you both so much, grow not glow. — reeps"
    portrait = "official christmas family portrait update: forgiveness secured, blankets deployed, sprout tucked in, hot cocoa flowing. merry christmas from the reaper-spore household 🍄🎄💜"
    if apology not in lore:
        errors.append("christmas apology quote missing or not verbatim")
    if portrait not in lore:
        errors.append("fireside family portrait caption missing or not verbatim")
    if '"/images/reeps-cozy-pfp.jpg"' not in lore:
        errors.append("reeps portrait is not the cozy pfp")

    # christmas art stays at the delivered full resolution
    try:
        from PIL import Image
    except ImportError:
        Image = None
    for name, size in (
        ("cassie-christmas-apology.jpg", (1152, 864)),
        ("cassie-cuddly-christmas.jpg", (1152, 864)),
        ("reeps-cozy-pfp.jpg", (1024, 1024)),
        ("2026-12-26-ruth-2-12.jpg", (1152, 864)),
        ("2026-12-28-2-cor-5-17.webp", (864, 1152)),
        ("2026-12-29-micah-7-8.webp", (864, 1152)),
    ):
        path = ROOT / "public/images" / name
        if not path.exists():
            errors.append(f"missing christmas image {name}")
        elif Image is not None and Image.open(path).size != size:
            errors.append(f"{name} is not full resolution {size[0]}x{size[1]}")

    # every image path referenced by the lore module must exist
    for url in sorted(set(re.findall(r'"/images/[^"]+"', lore))):
        path = ROOT / "public" / url.strip('"').lstrip("/")
        if not path.exists():
            errors.append(f"missing image {url}")

    index = json.loads((ROOT / "public/gdv-bible/index.json").read_text(encoding="utf-8"))
    if index["chapterCount"] != len(src_chs):
        errors.append("index chapterCount mismatch")
    if index.get("coverage") != "genesis 1 through ecclesiastes 2":
        errors.append("index coverage is not genesis 1 through ecclesiastes 2")
    if index.get("incoming") != "ecclesiastes 3 through revelation":
        errors.append("index incoming is not ecclesiastes 3 through revelation")
    if index.get("last") != {"book": "ecclesiastes", "ch": 2}:
        errors.append("index last chapter is not ecclesiastes 2")
    proverb_meta = next((b for b in index["books"] if b["slug"] == "proverbs"), None)
    if not proverb_meta or proverb_meta["chapters"] != list(range(1, 32)):
        errors.append("index proverbs chapters are not 1 through 31")
    eccl_meta = next((b for b in index["books"] if b["slug"] == "ecclesiastes"), None)
    if not eccl_meta or eccl_meta["chapters"] != [1, 2]:
        errors.append("index ecclesiastes chapters are not 1 through 2")
    if index["books"][-1]["slug"] != "ecclesiastes":
        errors.append("ecclesiastes is not the last canon book")
    job_meta = next((b for b in index["books"] if b["slug"] == "job"), None)
    if not job_meta or job_meta["chapters"] != list(range(1, 43)):
        errors.append("index job chapters are not 1 through 42")
    psalms_meta = next((b for b in index["books"] if b["slug"] == "psalms"), None)
    if not psalms_meta or psalms_meta["chapters"] != list(range(1, 151)):
        errors.append("index psalms chapters are not 1 through 150")

    verify_outer_scrolls(errors)

    lore_range = "genesis 1 through ecclesiastes 2"
    if lore_range not in lore:
        errors.append("lore gdv range is not genesis 1 through ecclesiastes 2")
    if "the outer scrolls" not in (ROOT / "src/App.tsx").read_text(encoding="utf-8"):
        errors.append("outer scrolls nav tab missing")

    if errors:
        print("VERIFY FAILED")
        for e in errors:
            print(" -", e)
        sys.exit(1)

    print(
        f"VERIFY OK: {len(src_chs)} gdv chapters genesis 1–ecclesiastes 2, "
        f"{len(daily_lore)} daily verses, outer scrolls kept separate, zero duplicates, zero missing verses"
    )


if __name__ == "__main__":
    main()
