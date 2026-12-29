import puppeteer from "puppeteer-core";

const BASE = process.env.APP_URL || "http://127.0.0.1:4173";
const chrome = process.env.CHROME_PATH || "/usr/local/bin/google-chrome";

const errors = [];
const consoleErrors = [];

function fail(msg) {
  errors.push(msg);
}

async function forceImages(page) {
  await page.evaluate(async () => {
    const imgs = [...document.images];
    for (const img of imgs) img.loading = "eager";
    await Promise.all(
      imgs.map(
        (img) =>
          img.complete
            ? Promise.resolve()
            : new Promise((res) => {
                const done = () => res();
                img.addEventListener("load", done, { once: true });
                img.addEventListener("error", done, { once: true });
                setTimeout(done, 8000);
              }),
      ),
    );
  });
}

async function brokenImages(page) {
  return page.$$eval("img", (imgs) =>
    imgs
      .filter((img) => img.naturalWidth === 0)
      .map((img) => img.getAttribute("src") || img.alt || "unknown"),
  );
}

const browser = await puppeteer.launch({
  executablePath: chrome,
  headless: "new",
  args: ["--no-sandbox", "--disable-gpu", "--window-size=1280,900"],
});

try {
  const page = await browser.newPage();
  page.setDefaultTimeout(15000);
  page.on("pageerror", (err) => consoleErrors.push(String(err)));
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("requestfailed", (req) => {
    fail("request failed: " + req.url() + " " + (req.failure()?.errorText || ""));
  });

  await page.setViewport({ width: 1280, height: 900 });
  await page.goto(BASE + "/#/lore", { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForFunction(() => document.body.innerText.includes("tod's law is god's law"));

  const loreText = await page.evaluate(() => document.body.innerText);
  for (const needle of [
    "the bunoverse lore bible",
    "tod's law is god's law",
    "adults only, start low, never alone, don't mix the bean, binging = chud behavior, kids banned",
    "Micah 7:8",
    "2 Corinthians 5:17",
    "Ruth 2:12",
    "John 1:14",
    "open the gdv bible",
  ]) {
    if (!loreText.includes(needle)) fail("lore page missing: " + needle);
  }

  await forceImages(page);
  let bad = await brokenImages(page);
  if (bad.length) fail("broken lore images: " + bad.join(", "));

  const cards = await page.$$(".gb-card");
  if (cards.length < 3) fail("expected character/profile cards");
  // open a character card if present
  const profileCard = await page.$('[role="button"][tabindex="0"]');
  if (profileCard) {
    await profileCard.click();
    const opened = await page
      .waitForFunction(() => document.body.innerText.includes("✕ close"), { timeout: 5000 })
      .then(() => true)
      .catch(() => false);
    if (!opened) fail("profile popup did not open");
    await page.keyboard.press("Escape");
  }

  await page.goto(BASE + "/#/lore/gdv-bible", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => document.body.innerText.includes("open the gdv bible"));
  const gdvLink = await page.$('a[href="#/gdv/genesis/1"]');
  if (!gdvLink) fail("chapter 9 gdv link missing");
  await gdvLink.click();
  await page.waitForFunction(() => document.body.innerText.includes("in the beginning, before the hutch"));

  const gdvText = await page.evaluate(() => document.body.innerText);
  if (!gdvText.includes("ecclesiastes 3 through revelation")) {
    fail("gdv status banner missing incoming note");
  }
  if (!gdvText.includes("661 / 1,189 chapters")) {
    fail("gdv status banner missing chapter count");
  }
  if (!gdvText.includes("genesis 1 through ecclesiastes 2")) {
    fail("gdv status banner missing coverage range");
  }

  await page.goto(BASE + "/#/gdv/psalms/150", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => document.body.innerText.includes("psalms 150"));
  const psalms150 = await page.evaluate(() => document.body.innerText);
  if (!psalms150.includes("book of psalms: COMPLETE! 150/150 chapters")) {
    fail("psalms 150 last hutch note missing");
  }
  if (!psalms150.includes("proverbs 1 →")) {
    fail("psalms 150 missing next button to proverbs 1");
  }

  await page.goto(BASE + "/#/gdv/proverbs/1", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => document.body.innerText.includes("proverbs 1"));
  const proverbs1 = await page.evaluate(() => document.body.innerText);
  if (!proverbs1.includes("the proverbs of solomon the son of david, king of israel")) {
    fail("proverbs 1 gdv text missing");
  }
  if (!proverbs1.includes("← psalms 150")) {
    fail("proverbs 1 missing previous button to psalms 150");
  }

  await page.goto(BASE + "/#/gdv/proverbs/31", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => document.body.innerText.includes("proverbs 31"));
  const proverbs31 = await page.evaluate(() => document.body.innerText);
  if (!proverbs31.includes("ecclesiastes 1 →")) {
    fail("proverbs 31 missing next button to ecclesiastes 1");
  }

  await page.goto(BASE + "/#/gdv/ecclesiastes/1", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => document.body.innerText.includes("ecclesiastes 1"));
  const ecclesiastes1 = await page.evaluate(() => document.body.innerText);
  if (!ecclesiastes1.includes("the words of the preacher, the son of david, king in jerusalem")) {
    fail("ecclesiastes 1 gdv text missing");
  }
  if (!ecclesiastes1.includes("the cuni supply % is still 41")) {
    fail("ecclesiastes 1 cuni line missing");
  }
  if (!ecclesiastes1.includes("← proverbs 31")) {
    fail("ecclesiastes 1 missing previous button to proverbs 31");
  }
  if (!ecclesiastes1.includes("ecclesiastes 2 →")) {
    fail("ecclesiastes 1 missing next button to ecclesiastes 2");
  }

  await page.goto(BASE + "/#/gdv/ecclesiastes/2", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => document.body.innerText.includes("ecclesiastes 2"));
  const ecclesiastes2 = await page.evaluate(() => document.body.innerText);
  if (!ecclesiastes2.includes("i said in mine heart, go to now, i will prove thee with mirth")) {
    fail("ecclesiastes 2 gdv text missing");
  }
  if (!ecclesiastes2.includes("the cuni supply % rose to 100")) {
    fail("ecclesiastes 2 cuni line missing");
  }
  if (!ecclesiastes2.includes("a warm bowl of cuni and cassie's tea")) {
    fail("ecclesiastes 2 second cuni line missing");
  }
  if (!ecclesiastes2.includes("← ecclesiastes 1")) {
    fail("ecclesiastes 2 missing previous button to ecclesiastes 1");
  }
  if (!ecclesiastes2.includes("ecclesiastes 3 incoming")) {
    fail("ecclesiastes 2 missing incoming next button");
  }

  await page.click('input[aria-label="search the gdv bible"]');
  await page.type('input[aria-label="search the gdv bible"]', "hutch");
  const buttons = await page.$$("button");
  for (const b of buttons) {
    const label = await b.evaluate((el) => el.textContent || "");
    if (label.trim() === "search") {
      await b.click();
      break;
    }
  }
  const searched = await page
    .waitForSelector(".gdv-hit", { timeout: 20000 })
    .then(() => true)
    .catch(() => false);
  if (!searched) fail("search returned no hits");
  const canonHits = await page.evaluate(() => document.body.innerText);
  if (canonHits.includes("1 enoch") || canonHits.includes("book of giants")) {
    fail("canon search mixed in outer scrolls");
  }

  await page.goto(BASE + "/#/outer-scrolls", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => document.body.innerText.includes("The Outer Scrolls"));
  const outerHome = await page.evaluate(() => document.body.innerText);
  for (const needle of [
    "Historical & Deuterocanonical — background reading & historical context, not equal Scripture.",
    "Dead Sea Scrolls & Second Temple",
    "OT Apocrypha / Deuterocanon",
    "Early Church / Apostolic Fathers",
    "1 enoch",
    "the book of giants",
    "light the cave lamp",
  ]) {
    if (!outerHome.includes(needle)) fail("outer scrolls home missing: " + needle);
  }
  if (outerHome.includes("currently covers genesis 1 through ecclesiastes 2")) {
    fail("outer scrolls page mixed in the canon coverage banner");
  }

  await page.goto(BASE + "/#/outer-scrolls/1-enoch/1", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => document.body.innerText.includes("1 enoch 1"));
  const enoch1 = await page.evaluate(() => document.body.innerText);
  if (!enoch1.includes("here be the words of enoch's blessing")) {
    fail("1 enoch 1 gdv text missing");
  }

  await page.goto(BASE + "/#/outer-scrolls/book-of-giants/1", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => document.body.innerText.includes("the book of giants 1"));
  const giants1 = await page.evaluate(() => document.body.innerText);
  if (!giants1.includes("[...] the watchers defiled themselves [...]")) {
    fail("book of giants 1 lacuna text missing");
  }

  await page.click('input[aria-label="search the outer scrolls"]');
  await page.type('input[aria-label="search the outer scrolls"]', "watchers");
  const outerButtons = await page.$$("button");
  for (const b of outerButtons) {
    const label = await b.evaluate((el) => el.textContent || "");
    if (label.trim() === "search") {
      await b.click();
      break;
    }
  }
  const outerSearched = await page
    .waitForSelector(".outer-hit", { timeout: 20000 })
    .then(() => true)
    .catch(() => false);
  if (!outerSearched) fail("outer scrolls search returned no hits");
  const outerHitText = await page.evaluate(() => document.body.innerText);
  if (outerHitText.includes("genesis 1:") || outerHitText.includes("proverbs 1:")) {
    fail("outer scrolls search mixed in canon hits");
  }

  await page.setViewport({ width: 390, height: 844 });
  await page.goto(BASE + "/#/lore", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => document.body.innerText.includes("the lore bible"));
  const mobileText = await page.evaluate(() => document.body.innerText);
  if (!mobileText.includes("the gdv bible")) fail("mobile section switcher missing");
  if (!mobileText.includes("the outer scrolls")) fail("mobile outer scrolls tab missing");

  await page.goto(BASE + "/#/outer-scrolls/1-enoch/1", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => document.body.innerText.includes("1 enoch 1"));
  const mobileOuter = await page.evaluate(() => document.body.innerText);
  if (!mobileOuter.includes("The Outer Scrolls")) fail("mobile outer scrolls banner missing");

  await page.goto(BASE + "/#/gdv/genesis/1", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => document.body.innerText.includes("genesis 1"));

  await forceImages(page);
  bad = await brokenImages(page);
  if (bad.length) fail("broken images after navigation: " + bad.join(", "));

  if (consoleErrors.length) fail("console errors: " + consoleErrors.join(" | "));
} finally {
  await browser.close();
}

if (errors.length) {
  console.error("BROWSER CHECK FAILED");
  for (const e of errors) console.error(" -", e);
  process.exit(1);
}
console.log("BROWSER CHECK OK");
