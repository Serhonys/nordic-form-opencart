# TEST REPORT — NORDIC FORM on ocStore 3.0.4.1

**Date:** 2026-12-05 (Europe/Warsaw)  
**Build:** PR #7 / branch `cursor/ocstore-theme-stages7-9-38b7`  
**Engine:** ocStore 3.0.4.1 (`e4b129ee…`) local install at `/home/ubuntu/ocstore-3041`  
**Package:** `dist/nordic_form.ocmod.zip`  
**Status: PRE-RELEASE** — not yet commercial 1.0.0

## Verdict

Theme activates and covers high-traffic storefront routes with independent NORDIC FORM Twigs. Cart AJAX, option validation, currency/language forms, blog Twigs, and Architects JSON in `oc_setting` work on the local engine. **Do not ship as 1.0.0** until checkout UX polish, full Architects field coverage, screenshot parity vs Stage 6, and multi-language admin QA are complete.

## Environment

| Item | Value |
|---|---|
| PHP | 8.3.6 |
| DB | MariaDB, database `ocstore` |
| Serve | `php -S 127.0.0.1:8080 router.php` |
| Theme | `config_theme=nordic_form` |
| Store language | `uk-ua` (demo) |

## Smoke results

| Check | Result |
|---|---|
| Theme active | PASS |
| Home (`nf-hero`, localized chrome) | PASS |
| Category grid + `cart.add` cards | PASS |
| PDP AERO + `#button-cart` + `#input-quantity` + `checkout/cart/add` | PASS |
| PDP required options reject bare ATC | PASS (engine returns `error.option`) |
| ATC simple product → JSON success | PASS |
| Cart page NF markup | PASS |
| Checkout accordion + `.panel-body` (with items in cart) | PASS |
| Currency + language forms | PASS |
| Account login/register NF | PASS |
| Account/wishlist when guest | 302 → login (expected) |
| Compare / manufacturer / special / contact / 404 | PASS |
| Blog latest NF Twig | PASS |
| `theme_nordic_form_config` in DB | PASS |
| Russian hard-codes on uk-ua storefront | PASS (cleared for sampled strings) |
| Admin Architects draft/publish UI | IMPLEMENTED — not browser-automated this run (needs admin session) |
| Visual parity vs Stage 6 screenshots | NOT RUN |
| Payment / captcha Twigs | FALLBACK to default (by design) |

## What blocks 1.0.0

1. **Stage 6 visual regression** — Twig storefront not screenshot-diffed against locked HTML baseline.
2. **Architects completeness** — admin UI covers core Global/Header/Product/Catalog/Footer fields + JSON; not every Stage 5 prototype control (socials matrix, mega variants gallery, checkout labels, etc.).
3. **Checkout UX** — accordion JS contracts preserved; visual still uses Bootstrap panel chrome under NF shell (not full prototype checkout composition).
4. **Language packs** — theme + admin chrome for en/uk/ru/pl; core OC catalog strings still depend on installed language packs (pl-pl catalog UI may be incomplete without a full pack).
5. **Marketplace packaging QA** — zip built; Installer upload path not exercised end-to-end in this VM (files deployed via rsync).
6. **Modules** — oneclick/callback/quickview/livesearch exist but not fully QA’d against production mail/order flows.

## Install notes

See `theme/ocstore-3.0.4.1/INSTALL.md` (also in zip). Uninstall removes the event only — **no destructive wipe** of commerce data or request tables.
