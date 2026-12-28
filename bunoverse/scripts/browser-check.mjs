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
  if (!gdvText.includes("proverbs 1 through revelation")) {
    fail("gdv status banner missing incoming note");
  }
  if (!gdvText.includes("628 chapters")) {
    fail("gdv status banner missing chapter count");
  }
  if (!gdvText.includes("genesis 1 through psalms 150")) {
    fail("gdv status banner missing coverage range");
  }

  await page.goto(BASE + "/#/gdv/psalms/150", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => document.body.innerText.includes("psalms 150"));
  const psalms150 = await page.evaluate(() => document.body.innerText);
  if (!psalms150.includes("book of psalms: COMPLETE! 150/150 chapters")) {
    fail("psalms 150 last hutch note missing");
  }
  if (!psalms150.includes("proverbs 1 incoming")) {
    fail("psalms 150 missing incoming next button");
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

  await page.setViewport({ width: 390, height: 844 });
  await page.goto(BASE + "/#/lore", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => document.body.innerText.includes("the lore bible"));
  const mobileText = await page.evaluate(() => document.body.innerText);
  if (!mobileText.includes("the gdv bible")) fail("mobile section switcher missing");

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
