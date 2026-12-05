# Visual regression — Twig vs Stage 6 HTML baseline

**Date:** 2026-12-05 (Europe/Warsaw)  
**Baseline:** Stage 6 LOCKED (`docs/VISUAL_AUDIT_STAGE6.md`, `prototype/`, `media/stage6/`)  
**Twig under test:** live ocStore 3.0.4.1 + `theme/ocstore-3.0.4.1` (recreated local install)  
**Branch / PR:** `cursor/twig-visual-regression-55de` (stacked on Stages 7–9 tip)  
**1.0.0 visual gate: FAIL**

---

## Method

| Item | Detail |
|---|---|
| Engine | Fresh `ocStore/ocStore` tag `v3.0.4.1` at `/home/ubuntu/ocstore-3041` (not in git) |
| Theme | rsync of `theme/ocstore-3.0.4.1/upload/` + DB theme activate + event `nordic_form` |
| Serve | `php -S 127.0.0.1:8080 router.php` |
| HTML baseline | `python3 -m http.server 8765` → `prototype/pages` |
| Capture | Playwright Chromium — `screenshots/twig-regression/capture.mjs` |
| Viewports | **1440×900** and **390×844** |
| Pages | home, category, PDP, cart, checkout |
| Outputs | Repo `screenshots/twig-regression/` + store `media/twig-regression/` (full-page + `-fold-` first viewport) |

Fixtures were **not** required — live Twig storefront rendered successfully.

Content caveat: HTML baseline uses furniture mock data (AERO). Live Twig uses ocStore demo electronics/catalog. Diffs below separate **chrome/layout** from **demo catalog content**.

---

## Gate summary

| Area | 1440 | 390 | Gate |
|---|---|---|---|
| Header chrome (3-tier + wordmark + search + actions) | Partial → improved | Partial → improved | **FAIL** (remaining density/locale chrome) |
| Mega closed by default | Fixed this PR | Fixed | **PASS** after fix |
| Home modular composition | Fail | Fail | **FAIL** |
| Category filters / toolbar composition | Fail | Fail | **FAIL** |
| PDP AERO shell | Pass structure | Pass structure | **PASS** structure / **FAIL** option chrome polish |
| Cart NF document layout | Partial | Partial | **FAIL** vs empty-state / composition |
| Checkout NF steps | Partial | Partial | **FAIL** (still Bootstrap panel under NF shell) |

**1.0.0 visual gate: FAIL** — clear regressions remain beyond the scoped fixes landed here.

---

## Material diffs

| ID | Severity | Page | Finding | Disposition |
|---|---|---|---|---|
| TR-01 | **Critical** | All | Mega (`#nf-mega`) always visible: Twig omitted `hidden` while theme CSS uses `.nf-mega:not([hidden]) { display:block }` (prototype sets `hidden` when closed) | **Fixed** — `hidden` on mega + JS toggles attribute |
| TR-02 | **Major** | All | Default `logo.png` / ocStore mark rendered instead of NORDIC FORM wordmark | **Fixed** — treat default logo paths as wordmark |
| TR-03 | **Major** | Home | Missing Stage 6 home modules: banner row, category tiles, Featured/New/Specials section heads, USP row — Twig home is hero + OC `content_top` modules only | Documented — needs layout/module wiring, not a CSS one-liner |
| TR-04 | **Major** | Category | Missing NF filter rail, chip filters, sort/limit/grid toolbar composition; OC column modules + default listing chrome remain | Documented — catalog composition work |
| TR-05 | **Major** | Checkout | Accordion still Bootstrap `.panel` under `.nf-checkout` shell; not full prototype step cards / guest radios composition | Sibling tip already improved step classes; full parity still open — **not redesigned here** |
| TR-06 | **Major** | Cart | Filled cart uses NF line/sheet markup but coupon/shipping/gift blocks + empty-state plane differ from Stage 6 empty cart composition | Documented |
| TR-07 | **Major** | PDP | AERO grid/filters/buy card present; OC option types render as large choice blocks rather than fabric swatches / frame pills of furniture baseline; demo factoids still RU hardcode in places | Structure **PASS**; polish open. Tab labels + archive/viewed strings localized this PR |
| TR-08 | **Minor** | All | Store language `uk-ua` + UAH vs EN/RUB HTML baseline — expected install locale, not architecture | Info |
| TR-09 | **Minor** | All | Demo catalog imagery/products ≠ AERO furniture placeholders | Info |
| TR-10 | **Minor** | PDP facts / plan pane | Marketing fact cards remain Russian hardcoded copy | Deferred (content), not blocking chrome |

---

## Fixes landed (scoped)

1. `common/menu.twig` — `#nf-mega` starts with `hidden`; archive link uses `text_archive`.  
2. `nordic.js` — `toggleMega` sets/clears `hidden` with `is-open`.  
3. `common/header.twig` — default OC/ocStore logos fall back to `.nf-wordmark`.  
4. PDP tabs / viewed module / archive nav — language keys en/uk/ru/pl (no RU hardcodes on those chrome strings).  
5. Mirrored under `packages/opencart3/`.

Re-capture after fix: mega closed on fold shots; NORDIC FORM wordmark visible; Ukrainian “Архів %” / “Нещодавно переглянуті” / PDP gallery filters present.

---

## Evidence paths

**Store media:** `/cursor/stores/bc-0f10f417-48fa-4521-97eb-c07f23618729/media/twig-regression/`  
**Repo:** `/agent/repos/nordic-form-opencart/screenshots/twig-regression/`  

Includes: `html-*` / `twig-*` for home|category|pdp|cart|checkout at 1440 & 390 (full-page) plus `*-fold-*` first viewport; `capture.mjs`, `capture-report.json`.

---

## Re-run

```bash
# Terminal A — HTML baseline
cd /agent/repos/nordic-form-opencart && python3 -m http.server 8765 --bind 127.0.0.1

# Terminal B — ocStore with theme deployed
cd /home/ubuntu/ocstore-3041 && php -S 127.0.0.1:8080 router.php

# Capture
cd /agent/repos/nordic-form-opencart
TWIG_BASE=http://127.0.0.1:8080 node screenshots/twig-regression/capture.mjs
```

---

## What still blocks 1.0.0 visual parity

1. Home modular section parity (banners / cats / multi product rails / USP).  
2. Category filter + toolbar composition.  
3. Checkout visual composition beyond Bootstrap panels.  
4. Cart empty-state + coupon sheet parity.  
5. PDP option chrome closer to AERO swatches/pills when option types allow.  
6. Optional: clear remaining RU marketing hardcodes in PDP fact/plan panes.
