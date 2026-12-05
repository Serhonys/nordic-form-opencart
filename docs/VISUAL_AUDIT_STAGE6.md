# Visual & functional audit — Stage 6 (HTML store baseline)

**Date:** 2026-12-05 (Europe/Warsaw)  
**Target:** Independent NORDIC FORM HTML store (`prototype/`)  
**Method:** Playwright Chromium sweep across 9 viewports + interaction-state captures; spot comparison to AERO / Header Architect prototypes (uploads + `references/`).  
**Scope:** Visual baseline lock before OpenCart Twig integration. **No Twig / Stage 5 work.**

---

## Verdict

**Visual baseline: LOCKED** for the Stage 4 HTML store after critical fixes on branch `cursor/visual-audit-stage6-5f07`.

Japandi / architectural intent is preserved: canvas + ink + hairline planes, Plus Jakarta brand mark, restrained radius, product planes (not Bootstrap card kits). PDP retains AERO configurator structure (swatches, frame/size, extras accordion, blueprint, demo price note, mobile buy bar). Header retains 3-tier chrome + mega variants via Architect.

---

## Viewports tested

| Width | Role | Horizontal page overflow (after fixes) |
|---|---|---|
| 1920 | Desktop XL | Pass |
| 1440 | Desktop | Pass |
| 1366 | Laptop | Pass |
| 1024 | Small laptop | Pass |
| 768 | Tablet | Pass |
| 430 | Large phone | Pass |
| 390 | iPhone-class | Pass |
| 360 | Android-class | Pass |
| 320 | Narrow | Pass (`overflow-x: clip`; no document scroll) |

Automated matrix: **126 page×viewport shots**, **0 remaining page-overflow failures** (`screenshots/stage6/audit-report.json`).

---

## Pages / flows checked

| Area | Result |
|---|---|
| Home (hero, banners, categories, featured/new/specials, manufacturers, USP) | Pass after card-visibility fix |
| Catalog (filters, sort, limit, grid/list, pagination) | Pass |
| PDP AERO (`product.html?id=aero-04`) | Pass — options, gallery filters, tabs, blueprint, ATC |
| Cart / checkout accordion | Pass |
| Login / account | Pass |
| Architect settings (accent save) | Pass (localStorage demo) |
| Mega menu / search suggest / cart drawer / account modal | Pass |
| Mobile tab bar + PDP mobile buy bar | Pass after cookie reposition |
| Wishlist / compare / blog / 404 | Pass (smoke) |

---

## Critical bugs found & fixed

| ID | Severity | Issue | Fix |
|---|---|---|---|
| S6-01 | **Critical** | Off-canvas drawers (`translateX(100%)`) expanded document width → horizontal overflow ≤430–320 | `overflow-x: clip` on `html`/`body`; drawer `max-width: 100vw`, `pointer-events` when closed (`design-system` CSS) |
| S6-02 | **Critical** | Product cards used `.nf-reveal` with `opacity: 0` until IntersectionObserver — home Featured/New/Specials appeared blank until scroll (and failed screenshots) | Removed reveal-hide from product cards; improved `initReveal` for any remaining uses |
| S6-03 | **Major** | Product card footer (Cmp + Add) overflowed card at 320 in 2-col grid | Footer wrap + `min-width: 0`; single-column grid `<360px` |
| S6-04 | **Major** | Cookie banner sat over mobile buy bar / blocked ATC clicks | Lower cookie stack position above buy bar + tabbar on small screens |
| S6-05 | **Major** | Opening cart left overlay blocking Account click | `closeCommerceOverlays()` before cart/account; Escape closes mega |

---

## Remaining issues (documented — not blocking baseline)

| ID | Severity | Notes |
|---|---|---|
| S6-10 | Minor | Search field hidden on default mobile header (`compact-56`); use Architect `search-bar-96` or tab flows — by design from Header Architect |
| S6-11 | Minor | Gallery / category chips and PDP tabs rely on horizontal scroll — intentional; clipped parents |
| S6-12 | Minor | SVG data-URI placeholders instead of photography — expected for Stage 4 mock-data |
| S6-13 | Minor | Cookie must be accepted once for clean mobile ATC automation; copy explains demo prefs |
| S6-14 | Minor | Some icon buttons rely on text labels (“Cmp”) — readable but short; consider `aria-label` polish in Stage 5 |
| S6-15 | Info | Demo pricing remains client-side (labeled on PDP) — server authority is Stage 5+ |

---

## Prototype comparison

| Concern | AERO / Header prototypes | Stage 4 store | Baseline |
|---|---|---|---|
| Palette / type | Ink, hairline, Inter + Plus Jakarta + Mono | Same tokens via `design-system/` | Locked |
| PDP configurator | Fabric/frame/size/extras, gallery modes, blueprint | Present; all OC option types in mock | Locked |
| Header | 3 schemes, mega 01–08, cart styles | Architect-driven chrome | Locked |
| Imagery | Unsplash demo | Local SVG placeholders | Locked as mock (not photo-final) |
| Cards | Not Bootstrap | Media + type planes | Locked |

---

## Evidence

**Repo:** `/agent/repos/nordic-form-opencart/screenshots/stage6/`  
(~135 PNGs + `audit.mjs` + `audit-report.json`)

**Project media (key shots):** `/cursor/stores/bc-0f10f417-48fa-4521-97eb-c07f23618729/media/stage6/`

Includes: `home-1440/390`, `category-1440/390`, `pdp-1440/768/390/320`, `cart-1440`, `checkout-1440`, `architect-1440`, `login-390`, mega/cart/account/search/PDP interaction states.

---

## What is locked as visual baseline

1. Design-system tokens + components under `design-system/` (post S6 overflow/drawer/tabs fixes).  
2. Store chrome + layouts in `prototype/` (header Architect modes, home modular sections, catalog, AERO PDP, cart/checkout, account suite).  
3. Screenshot corpus in `screenshots/stage6/` as reference for Stage 5 Twig parity.  
4. Aesthetic rule: **do not simplify into Bootstrap-like card kits** when porting to OpenCart.

---

## How to re-run audit

```bash
cd /agent/repos/nordic-form-opencart
python3 -m http.server 8765 --bind 127.0.0.1
# other terminal:
node screenshots/stage6/audit.mjs
```
