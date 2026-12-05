/**
 * Twig visual regression capture — HTML baseline + Twig (or fixtures)
 * Run: node screenshots/twig-regression/capture.mjs
 */
import { chromium } from "/tmp/node_modules/playwright/index.mjs";
import fs from "fs";
import path from "path";

const OUT = "/agent/repos/nordic-form-opencart/screenshots/twig-regression";
const MEDIA = "/cursor/stores/bc-0f10f417-48fa-4521-97eb-c07f23618729/media/twig-regression";

const VIEWPORTS = [
  { name: "1440", width: 1440, height: 900 },
  { name: "390", width: 390, height: 844 },
];

const HTML_BASE = process.env.HTML_BASE || "http://127.0.0.1:8765/prototype/pages";
const TWIG_BASE = process.env.TWIG_BASE || ""; // e.g. http://127.0.0.1:8080
const FIXTURE_BASE = process.env.FIXTURE_BASE || "http://127.0.0.1:8766";

const HTML_PAGES = [
  { id: "home", url: "/home.html" },
  { id: "category", url: "/category.html" },
  { id: "pdp", url: "/product.html?id=aero-04" },
  { id: "cart", url: "/cart.html" },
  { id: "checkout", url: "/checkout.html" },
];

const TWIG_PAGES = [
  { id: "home", path: "/" },
  { id: "category", path: "/index.php?route=product/category&path=20" },
  { id: "pdp", path: "/index.php?route=product/product&product_id=42" },
  { id: "cart", path: "/index.php?route=checkout/cart" },
  { id: "checkout", path: "/index.php?route=checkout/checkout" },
];

const TWIG_ATC_PRODUCT_ID = process.env.TWIG_ATC_PRODUCT_ID || "28";

const FIXTURE_PAGES = [
  { id: "home", url: "/home.html" },
  { id: "category", url: "/category.html" },
  { id: "pdp", url: "/product.html" },
  { id: "cart", url: "/cart.html" },
  { id: "checkout", url: "/checkout.html" },
];

fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(MEDIA, { recursive: true });

async function shot(page, name) {
  const file = path.join(OUT, `${name}.png`);
  await page.screenshot({ path: file, fullPage: true });
  fs.copyFileSync(file, path.join(MEDIA, `${name}.png`));
  console.log("wrote", name);
}

async function dismissCookies(page) {
  try {
    const btn = page.locator('[data-nf-cookie-accept], .nf-cookie button, button:has-text("Accept"), button:has-text("OK")').first();
    if (await btn.isVisible({ timeout: 800 })) await btn.click({ timeout: 1000 });
  } catch {}
}

async function seedTwigCart(page, base) {
  // Add a simple demo product so cart/checkout pages are non-empty.
  await page.goto(base + "/", { waitUntil: "domcontentloaded", timeout: 45000 });
  await page.evaluate(async (productId) => {
    const body = new URLSearchParams();
    body.set("product_id", productId);
    body.set("quantity", "1");
    await fetch("index.php?route=checkout/cart/add", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8" },
      body,
      credentials: "same-origin",
    });
  }, TWIG_ATC_PRODUCT_ID);
  await page.waitForTimeout(300);
}

async function captureSet(browser, label, base, pages, urlKey, opts = {}) {
  const results = [];
  for (const vp of VIEWPORTS) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();
    if (opts.seedCart) {
      try {
        await seedTwigCart(page, base);
      } catch (e) {
        console.warn("cart seed failed", e.message);
      }
    }
    for (const p of pages) {
      const url = base + (urlKey === "url" ? p.url : p.path);
      try {
        await page.goto(url, { waitUntil: "networkidle", timeout: 45000 });
        await page.waitForTimeout(700);
        await dismissCookies(page);
        await page.waitForTimeout(250);
        // Prefer first viewport of content; clip tall pages for fair compare
        const name = `${label}-${p.id}-${vp.name}`;
        await shot(page, name);
        results.push({ name, ok: true, url });
      } catch (e) {
        console.error("FAIL", label, p.id, vp.name, e.message);
        results.push({ name: `${label}-${p.id}-${vp.name}`, ok: false, error: e.message, url });
      }
    }
    await context.close();
  }
  return results;
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  const report = { html: [], twig: [], fixture: [], mode: null };

  report.html = await captureSet(browser, "html", HTML_BASE, HTML_PAGES, "url");

  let twigOk = false;
  if (TWIG_BASE) {
    try {
      const res = await fetch(TWIG_BASE + "/");
      twigOk = res.ok || res.status < 500;
    } catch {
      twigOk = false;
    }
  }

  if (twigOk) {
    report.mode = "live-ocstore";
    report.twig = await captureSet(browser, "twig", TWIG_BASE, TWIG_PAGES, "path", {
      seedCart: true,
    });
  } else {
    // Try fixtures
    let fixtureOk = false;
    try {
      const res = await fetch(FIXTURE_BASE + "/home.html");
      fixtureOk = res.ok;
    } catch {
      fixtureOk = false;
    }
    if (fixtureOk) {
      report.mode = "twig-static-fixtures";
      report.fixture = await captureSet(browser, "twig", FIXTURE_BASE, FIXTURE_PAGES, "url");
    } else {
      report.mode = "html-only";
      console.warn("No Twig live store or fixtures available");
    }
  }

  fs.writeFileSync(path.join(OUT, "capture-report.json"), JSON.stringify(report, null, 2));
  await browser.close();
  console.log("mode:", report.mode);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
