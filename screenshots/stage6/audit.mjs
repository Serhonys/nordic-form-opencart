/**
 * Stage 6 visual audit — Playwright sweep
 * Run: node screenshots/stage6/audit.mjs
 */
import { chromium } from "/tmp/node_modules/playwright/index.mjs";
import fs from "fs";
import path from "path";

const BASE = "http://127.0.0.1:8765/prototype/pages";
const OUT = "/agent/repos/nordic-form-opencart/screenshots/stage6";
const MEDIA = "/cursor/stores/bc-0f10f417-48fa-4521-97eb-c07f23618729/media/stage6";

const VIEWPORTS = [
  { name: "1920", width: 1920, height: 1080 },
  { name: "1440", width: 1440, height: 900 },
  { name: "1366", width: 1366, height: 768 },
  { name: "1024", width: 1024, height: 768 },
  { name: "768", width: 768, height: 1024 },
  { name: "430", width: 430, height: 932 },
  { name: "390", width: 390, height: 844 },
  { name: "360", width: 360, height: 800 },
  { name: "320", width: 320, height: 568 },
];

const PAGES = [
  { id: "home", url: "/home.html" },
  { id: "category", url: "/category.html" },
  { id: "pdp", url: "/product.html?id=aero-04" },
  { id: "cart", url: "/cart.html" },
  { id: "checkout", url: "/checkout.html" },
  { id: "login", url: "/login.html" },
  { id: "account", url: "/account.html" },
  { id: "architect", url: "/architect.html" },
  { id: "wishlist", url: "/wishlist.html" },
  { id: "compare", url: "/compare.html" },
  { id: "search", url: "/search.html?q=aero" },
  { id: "contact", url: "/contact.html" },
  { id: "blog", url: "/blog.html" },
  { id: "not-found", url: "/not-found.html" },
];

const KEY_SHOTS = new Set([
  "home-1440",
  "home-390",
  "category-1440",
  "category-390",
  "pdp-1440",
  "pdp-390",
  "pdp-768",
  "cart-1440",
  "checkout-1440",
  "architect-1440",
  "login-390",
]);

fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(MEDIA, { recursive: true });

function copyKey(file) {
  const base = path.basename(file, ".png");
  if (KEY_SHOTS.has(base) || base.includes("state-")) {
    fs.copyFileSync(file, path.join(MEDIA, path.basename(file)));
  }
}

async function measureOverflow(page) {
  return page.evaluate(() => {
    const doc = document.documentElement;
    const clientW = doc.clientWidth;
    const canScrollX = (el) => {
      let n = el;
      while (n && n !== document.body) {
        const cs = getComputedStyle(n);
        if (/(auto|scroll|clip|hidden)/.test(cs.overflowX)) return true;
        n = n.parentElement;
      }
      return false;
    };
    const offenders = [];
    document.querySelectorAll("body *").forEach((el) => {
      const cs = getComputedStyle(el);
      if (cs.position === "fixed" || cs.position === "sticky") return;
      if (canScrollX(el)) return;
      const r = el.getBoundingClientRect();
      if (r.right > clientW + 1 && r.left < clientW) {
        offenders.push({
          tag: el.tagName.toLowerCase(),
          cls: (el.className || "").toString().slice(0, 80),
          right: Math.round(r.right),
          left: Math.round(r.left),
          clientW,
        });
      }
    });
    const pageScroll = doc.scrollWidth > clientW + 2;
    return {
      overflow: pageScroll || offenders.length > 0,
      scrollW: doc.scrollWidth,
      clientW,
      delta: doc.scrollWidth - clientW,
      offenders: offenders.slice(0, 8),
    };
  });
}

async function a11yBasics(page) {
  return page.evaluate(() => {
    const imgs = [...document.querySelectorAll("img")];
    const missingAlt = imgs.filter((i) => !i.hasAttribute("alt")).length;
    const buttons = [...document.querySelectorAll("button")];
    const unlabeled = buttons.filter((b) => {
      const t = (b.textContent || "").trim();
      return !t && !b.getAttribute("aria-label") && !b.getAttribute("title");
    }).length;
    const inputs = [...document.querySelectorAll("input, select, textarea")];
    const noLabel = inputs.filter((i) => {
      if (i.type === "hidden") return false;
      const id = i.id;
      if (id && document.querySelector(`label[for="${id}"]`)) return false;
      if (i.closest("label")) return false;
      if (i.getAttribute("aria-label") || i.getAttribute("placeholder")) return false;
      return true;
    }).length;
    return { missingAlt, unlabeledButtons: unlabeled, inputsMissingLabel: noLabel, imgCount: imgs.length };
  });
}

const report = { generatedAt: new Date().toISOString(), viewports: VIEWPORTS.map((v) => v.name), results: [], states: [], summary: {} };

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext();
const page = await context.newPage();

for (const vp of VIEWPORTS) {
  await page.setViewportSize({ width: vp.width, height: vp.height });
  for (const p of PAGES) {
    const url = BASE + p.url;
    const id = `${p.id}-${vp.name}`;
    try {
      const resp = await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });
      await page.waitForTimeout(350);
      const overflow = await measureOverflow(page);
      const a11y = await a11yBasics(page);
      const file = path.join(OUT, `${id}.png`);
      await page.screenshot({ path: file, fullPage: true });
      copyKey(file);
      report.results.push({
        id,
        page: p.id,
        viewport: vp.name,
        status: resp?.status() || 0,
        overflow: overflow.overflow,
        overflowDelta: overflow.delta,
        offenders: overflow.offenders,
        a11y,
        shot: file,
      });
      process.stdout.write(`${overflow.overflow ? "OVERFLOW" : "ok"} ${id}\n`);
    } catch (e) {
      report.results.push({ id, page: p.id, viewport: vp.name, error: String(e) });
      process.stdout.write(`ERR ${id} ${e}\n`);
    }
  }
}

// Interactive states at 1440 and 390
async function captureStates(width, height, tag) {
  await page.setViewportSize({ width, height });
  await page.goto(BASE + "/home.html", { waitUntil: "networkidle" });
  await page.waitForTimeout(400);

  // mega menu (desktop catalog btn, else mobile tabbar)
  let megaBtn = page.locator(".nf-catalog[data-nf-mega-open]").first();
  if (!(await megaBtn.isVisible().catch(() => false))) {
    megaBtn = page.locator(".nf-tabbar [data-nf-mega-open]").first();
  }
  if (await megaBtn.count()) {
    await megaBtn.click({ force: true });
    await page.waitForTimeout(300);
    let file = path.join(OUT, `state-mega-${tag}.png`);
    await page.screenshot({ path: file, fullPage: false });
    copyKey(file);
    report.states.push({ id: `mega-${tag}`, shot: file, overflow: (await measureOverflow(page)).overflow });
    await page.keyboard.press("Escape");
    await page.waitForTimeout(150);
  }

  // search suggest
  const search = page.locator("[data-nf-search-input]").first();
  if (await search.count()) {
    await search.fill("aero");
    await page.waitForTimeout(300);
    let file = path.join(OUT, `state-search-${tag}.png`);
    await page.screenshot({ path: file, fullPage: false });
    copyKey(file);
    report.states.push({ id: `search-${tag}`, shot: file });
  }

  // cart drawer via add on category
  await page.goto(BASE + "/category.html", { waitUntil: "networkidle" });
  await page.waitForTimeout(400);
  const add = page.locator("[data-quick-add]").first();
  if (await add.count()) {
    await add.click();
    await page.waitForTimeout(500);
    let file = path.join(OUT, `state-cart-${tag}.png`);
    await page.screenshot({ path: file, fullPage: false });
    copyKey(file);
    report.states.push({ id: `cart-${tag}`, shot: file, overflow: (await measureOverflow(page)).overflow });
  }

  // dismiss cart/overlay before account
  await page.keyboard.press("Escape");
  await page.waitForTimeout(200);
  const overlay = page.locator("#nfOverlay.is-open");
  if (await overlay.count()) {
    await overlay.click({ force: true });
    await page.waitForTimeout(200);
  }

  // account modal
  const acc = page.locator("[data-nf-account]").first();
  if (await acc.count()) {
    await acc.click({ force: true });
    await page.waitForTimeout(400);
    let file = path.join(OUT, `state-account-${tag}.png`);
    await page.screenshot({ path: file, fullPage: false });
    copyKey(file);
    report.states.push({ id: `account-${tag}`, shot: file });
    await page.keyboard.press("Escape");
  }

  // PDP options + mobile buy
  await page.goto(BASE + "/product.html?id=aero-04", { waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  const swatch = page.locator(".nf-swatch").nth(1);
  if (await swatch.count()) await swatch.click();
  await page.waitForTimeout(200);
  let file = path.join(OUT, `state-pdp-options-${tag}.png`);
  await page.screenshot({ path: file, fullPage: true });
  copyKey(file);
  report.states.push({ id: `pdp-options-${tag}`, shot: file, overflow: (await measureOverflow(page)).overflow });

  const atc = page.locator("[data-pdp-atc]").first();
  if (await atc.count()) {
    await atc.click();
    await page.waitForTimeout(600);
    file = path.join(OUT, `state-pdp-atc-${tag}.png`);
    await page.screenshot({ path: file, fullPage: false });
    copyKey(file);
    report.states.push({ id: `pdp-atc-${tag}`, shot: file });
  }
}

try {
  await captureStates(1440, 900, "1440");
  await captureStates(390, 844, "390");

  // Architect settings smoke
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(BASE + "/architect.html", { waitUntil: "networkidle" });
  await page.waitForTimeout(400);
  const forest = page.locator('[data-set="accentColor"][data-val="#16A34A"]');
  if (await forest.count()) {
    await forest.click();
    await page.locator("#archSave").click();
    await page.waitForTimeout(400);
    const file = path.join(OUT, "state-architect-forest-1440.png");
    await page.screenshot({ path: file, fullPage: false });
    copyKey(file);
    report.states.push({ id: "architect-forest-1440", shot: file });
  }
} catch (e) {
  report.states.push({ error: String(e) });
  console.error("state capture error", e);
}

await browser.close();

const overflows = report.results.filter((r) => r.overflow);
const errors = report.results.filter((r) => r.error);
report.summary = {
  totalShots: report.results.length,
  overflowCount: overflows.length,
  errorCount: errors.length,
  overflowIds: overflows.map((r) => r.id),
  stateCount: report.states.filter((s) => !s.error).length,
};

fs.writeFileSync(path.join(OUT, "audit-report.json"), JSON.stringify(report, null, 2));
console.log("\nSUMMARY", JSON.stringify(report.summary, null, 2));
console.log("Wrote", path.join(OUT, "audit-report.json"));
