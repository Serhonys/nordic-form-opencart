# Visual regression — Twig vs Stage 6 HTML baseline

**Date:** 2026-12-05 (Europe/Warsaw)  
**Baseline:** Stage 6 LOCKED (`docs/VISUAL_AUDIT_STAGE6.md`, `prototype/`, `media/stage6/`)  
**Twig under test:** live ocStore 3.0.4.1 + `theme/ocstore-3.0.4.1` (recreated local install)  
**Branch / PR:** `cursor/twig-visual-regression-55de` → [#8](https://github.com/Serhonys/nordic-form-opencart/pull/8) (stacked on #7)  
**1.0.0 visual gate: FAIL** (TR-01–04, TR-06–07 chrome closed; TR-05 checkout residual Bootstrap + unthemed payment modules + demo-content parity remain)

---

## Method

| Item | Detail |
|---|---|
| Engine | Fresh `ocStore/ocStore` tag `v3.0.4.1` at `/home/ubuntu/ocstore-3041` (not in git) |
| Theme | rsync of `theme/ocstore-3.0.4.1/upload/` + DB theme activate + event `nordic_form` |
| Serve | `php -S 127.0.0.1:8080 router.php` |
| HTML baseline | `python3 -m http.server 8765` → `prototype/pages` |
| Capture | Playwright Chromium — `screenshots/twig-regression/capture.mjs` (+ focused PDP re-capture) |
| Viewports | **1440×900** and **390×844** |
| Pages | home, category, PDP, cart (empty + filled), checkout |
| Outputs | Repo `screenshots/twig-regression/` + store `media/twig-regression/` |

Fixtures were **not** required — live Twig storefront rendered successfully.

Content caveat: HTML baseline uses furniture mock data (AERO). Live Twig uses ocStore demo electronics/catalog. Diffs separate **chrome/layout** from **demo catalog content**.

---

## Gate summary

| Area | 1440 | 390 | Gate |
|---|---|---|---|
| Header chrome (wordmark + mega closed) | Pass after TR-01/02 | Pass | **PASS** (locale density still differs) |
| Home modular composition | Pass structure | Pass structure | **PASS** (TR-03) |
| Category filters / toolbar | Pass structure | Pass structure | **PASS** (TR-04) |
| PDP AERO shell + option chrome | Pass structure | Pass structure | **PASS** (TR-07 — OC→NF map) |
| Cart empty + coupon/shipping/gift | Pass structure | Pass structure | **PASS** (TR-06) |
| Checkout deep composition | Improved | Improved | **FAIL** (TR-05 residual Bootstrap / payment modules) |

**1.0.0 visual gate: FAIL** — TR-05 improved on #7 (cards/`nf-radio`/aside/COD twigs) but residual `.panel` accordion + unthemed payment modules block Stage 6 screenshot PASS. Demo-content parity still open. Overall gate not earned.

---

## Material diffs

| ID | Severity | Page | Finding | Disposition |
|---|---|---|---|---|
| TR-01 | Critical | All | Mega always open (`:not([hidden])` vs missing `hidden`) | **Fixed** |
| TR-02 | Major | All | Default ocStore logo vs wordmark | **Fixed** |
| TR-03 | Major | Home | Banner row, category tiles, Featured/New/Specials heads, manufacturers, USP | **Fixed** — event hydrates home rails; module twigs + latest/special on home layout |
| TR-04 | Major | Category | Filter rail / chips / sort-limit-grid toolbar | **Fixed** — `nf-catalog-layout` + filters panel + toolbar |
| TR-05 | Major | Checkout | Bootstrap accordion under NF shell | **Improved on #7** (cards/`nf-radio`/aside summary/COD+free_checkout NF buttons); residual `.panel` accordion + other payment modules block Stage 6 PASS — full redesign would break/multiply OC AJAX surface |
| TR-06 | Major | Cart | Empty-state + coupon/shipping/gift blocks | **Fixed** — empty cart via `error/not_found` detection → `nf-empty`; totals as stacked `nf-cart-tool-block` (no Bootstrap panels) |
| TR-07 | Major | PDP | Option chrome ≠ AERO swatches/pills | **Fixed** — OC type map to NF swatches/pills/select/fields/extras; no furniture color invent; server price/option authority kept |
| TR-08–10 | Minor/Info | — | Locale, demo catalog | Documented; PDP fact/plan RU hardcodes → language keys (en/uk/ru/pl) |

---

## Fixes landed (this PR)

### Pass 1
1. Mega `hidden` + JS toggle; wordmark for default logos; chrome i18n (archive/tabs/viewed).

### Pass 2 (TR-03 / 04 / 06)
1. **Home** — `hydrateHome()` injects banners, category tiles, manufacturers, USPs; `home.twig` composes Stage 6 order around OC `content_top` (slideshow/featured/latest/special/carousel). Featured/latest/special module twigs use `nf-section__head` + Shop/View all.  
2. **Category** — `nf-filter-bar` chips, `nf-filters-panel` (availability + OC column modules), toolbar sort/limit selects + grid/list pills; JS toggles.  
3. **Cart** — filled: `nf-cart-doc` + stacked coupon/shipping/voucher/reward tool blocks; empty: ocStore uses `error/not_found` → theme flags `nf_empty_cart` and renders Stage 6 empty plane.  
4. Scoped CSS for cart tools / filter bar only (no `.nf-checkout` rewrite).  
5. Mirrored under `packages/opencart3/`.

### Pass 3 (TR-07)
1. **PDP options** — map OC types closer to AERO `pdp.js`:
   - `radio` + option images → `.nf-swatches` / `.nf-swatch` (no invented furniture color map)
   - `radio` without images / `select` (≤8 values) → `.nf-option-grid` / `.nf-option` pills with server `price_prefix`+`price` meta
   - `select` (>8) → native `.nf-input` `<select>`
   - `checkbox` → `.nf-accordion` + `.nf-extra` / `.nf-check`
   - text/textarea/file/date/time/datetime → `.nf-field`
2. ATC still posts real `option[product_option_id]` radios/checkboxes/selects/text — server validates; no client BASE_PRICE.
3. Fact / plan / ship / installment / urgency / extras strings moved to theme language keys (en/uk/ru/pl); Cyrillic removed from Twig source.
4. PDP shots re-captured: `twig-pdp-{1440,390}.png` (+ folds) vs HTML AERO baseline.

---

## Evidence paths

**Store media:** `/cursor/stores/bc-0f10f417-48fa-4521-97eb-c07f23618729/media/twig-regression/`  
**Repo:** `/agent/repos/nordic-form-opencart/screenshots/twig-regression/`  

Includes empty-cart shots: `twig-cart-empty-{1440,390}.png` (+ folds).  
PDP re-capture: `twig-pdp-{1440,390}.png`, `html-pdp-{1440,390}.png` (+ folds).

---

## Re-run

```bash
cd /agent/repos/nordic-form-opencart && python3 -m http.server 8765 --bind 127.0.0.1
cd /home/ubuntu/ocstore-3041 && php -S 127.0.0.1:8080 router.php
TWIG_BASE=http://127.0.0.1:8080 node screenshots/twig-regression/capture.mjs
```

---

## What still blocks 1.0.0 visual parity

1. **TR-05** residual Bootstrap `.panel` accordion + unthemed payment modules (beyond COD/free_checkout NF buttons). Full Stage 6 screenshot PASS needs payment-module markup redesign or accepting OC accordion contracts as residual.  
2. Demo catalog / locale content vs furniture baseline (not architecture).  
