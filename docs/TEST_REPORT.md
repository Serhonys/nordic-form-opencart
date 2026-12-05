# TEST REPORT — NORDIC FORM on ocStore 3.0.4.1

**Date:** 2026-12-05 (Europe/Warsaw)  
**Build:** PR #7 / `cursor/ocstore-theme-stages7-9-38b7` + stacked PR #8 visual  
**Engine:** ocStore 3.0.4.1 local `/home/ubuntu/ocstore-3041`  
**Package:** `dist/nordic_form.ocmod.zip`  
**Status: PRE-RELEASE** — not commercial 1.0.0

## Verdict

Storefront + admin theme are usable on a real ocStore 3.0.4.1 install. Checkout step cards / guest radios pushed closer to Stage 6 HTML while keeping OC accordion/AJAX contracts. Theme Architects split-screen studio on server draft/publish. Installer file-path E2E documented. **Visual parity vs Stage 6: FAIL** for 1.0.0 gate — TR-03/04/06/07 closed on PR #8; TR-05 remains. See `docs/VISUAL_REGRESSION_TWIG.md`.

## Smoke (storefront)

| Check | Result |
|---|---|
| Theme active | PASS |
| Home / category / PDP / cart | PASS |
| PDP required options reject bare ATC | PASS |
| Simple ATC JSON success | PASS |
| Checkout contracts + TR-05 step cards / `nf-radio` | PASS (with cart items) |
| Currency / language forms | PASS |
| Blog latest NF | PASS |
| Account guest → login | PASS (302 expected) |

## Checkout TR-05 (PR #7)

| Check | Result |
|---|---|
| Numbered step heads (`N · label`) | PASS (strips OC “Step/Крок N:” prefix after AJAX) |
| Card gap / radius / border vs Bootstrap chrome | PASS under `.nf-checkout` |
| Guest/register `nf-radio` + shipping/payment radios | PASS |
| `is-open` sync with Bootstrap collapse | PASS |
| `#accordion` / `.panel-body` / collapse ids | PASS (unchanged contracts) |
| Full Stage 6 screenshot gate | **Open** — closer, not claimed PASS |

## Architects admin (split-screen)

| Check | Result |
|---|---|
| Studio shell + iframe preview + draft/publish | PASS (server; see prior notes) |
| Full Stage 5 control chrome | Incomplete |

## Installer E2E

| Check | Result |
|---|---|
| Zip structure (`install.xml` + `upload/`) | PASS |
| Extract + deploy upload/ (Installer-equivalent) | PASS |
| `oc_extension_install` + `oc_extension_path` bookkeeping | PASS |
| Theme event activate + home renders | PASS (event must be present) |
| Uninstall dry-run (event/extension/paths; **no** table wipe) | PASS (documented) |
| Admin UI Extensions → Installer multipart upload | **NOT EXERCISED** (needs browser admin session) |

## Visual parity (Stage 6)

| Check | Result |
|---|---|
| Live ocStore Twig screenshots vs HTML baseline (home/category/PDP/cart/checkout @ 1440 & 390) | **RUN** — `docs/VISUAL_REGRESSION_TWIG.md`, `screenshots/twig-regression/` |
| 1.0.0 visual gate | **FAIL** (TR-05 remains; demo-content parity open) |
| Mega closed by default | PASS (TR-01) |
| NORDIC FORM wordmark (no default ocStore logo) | PASS (TR-02) |
| Home modular sections (banners/cats/Featured·New·Specials/USP) | **PASS** structure (TR-03 on PR #8) |
| Category NF filters/chips/toolbar | **PASS** structure (TR-04 on PR #8) |
| Cart empty-state + coupon/shipping/gift blocks | **PASS** structure (TR-06 on PR #8) |
| PDP AERO shell + OC→NF option chrome | **PASS** structure (TR-07 on PR #8) |
| Checkout step cards + guest radios (TR-05) | **Improved** on #7 — full Stage 6 screenshot gate still open |

## Language QA

See `docs/LANGUAGE_QA.md` (store + repo). Theme/admin chrome key parity en/uk/ru/pl: PASS (Architects studio + archive/PDP tab/viewed + fact/plan/option chrome strings). Full pl-pl core pack: **absent** on test shop (theme file only).

## Blocks 1.0.0

1. Stage 6 visual regression remaining: TR-05 checkout gate — see `VISUAL_REGRESSION_TWIG.md` (TR-03/04/06/07 closed on PR #8)  
2. Architects full Stage 5 control-surface parity (remaining pill/toggle chrome + non-JSON structured socials/columns)  
3. Marketplace Installer UI upload E2E (browser admin)  
4. Full pl (and optionally ru) **core** language packs for commercial locale switch  
5. Payment module visual pass + order/mail module QA  

## Coordination note

PR #8 closes TR-01–04 and TR-06–07 (mega/wordmark/home/category/cart/PDP options) without rewriting `.nf-checkout`. PR #7 checkout TR-05 stays under `.nf-checkout`. Architects stay admin-scoped. Still PRE-RELEASE — not 1.0.0.
