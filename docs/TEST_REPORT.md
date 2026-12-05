# TEST REPORT — NORDIC FORM on ocStore 3.0.4.1

**Date:** 2026-12-05 (Europe/Warsaw)  
**Build:** PR #7 / `cursor/ocstore-theme-stages7-9-38b7`  
**Engine:** ocStore 3.0.4.1 local `/home/ubuntu/ocstore-3041`  
**Package:** `dist/nordic_form.ocmod.zip`  
**Status: PRE-RELEASE** — not commercial 1.0.0

## Verdict

Storefront + admin theme are usable on a real ocStore 3.0.4.1 install. Checkout now uses NORDIC FORM step composition while keeping OC accordion/AJAX contracts. Architects admin field map expanded toward Stage 5 `SETTINGS_REGISTRY`. Installer file-path E2E + uninstall dry-run documented. **1.0.0 still blocked** (see below). Visual Twig↔Stage 6 regression may be owned by a sibling worker — this report does not claim screenshot parity.

## Smoke (storefront)

| Check | Result |
|---|---|
| Theme active | PASS |
| Home / category / PDP / cart | PASS |
| PDP required options reject bare ATC | PASS |
| Simple ATC JSON success | PASS |
| Checkout `#accordion` + `.panel-body` + `nf-checkout-step*` | PASS (with cart items) |
| Currency / language forms | PASS |
| Blog latest NF | PASS |
| Account guest → login | PASS (302 expected) |

## Installer E2E

| Check | Result |
|---|---|
| Zip structure (`install.xml` + `upload/`) | PASS |
| Extract + deploy upload/ (Installer-equivalent) | PASS (109 files) |
| `oc_extension_install` + `oc_extension_path` bookkeeping | PASS |
| Theme event activate + home renders | PASS |
| Uninstall dry-run (event/extension/paths; **no** table wipe / commerce wipe) | PASS (documented) |
| Admin UI Extensions → Installer multipart upload | **NOT EXERCISED** (needs browser admin session) |

## Architects admin

| Check | Result |
|---|---|
| Draft/publish → `theme_nordic_form_draft` / `_config` | Implemented (server) |
| Field map vs SETTINGS_REGISTRY | Expanded (mega 01–08, socials JSON, product gallery/density toggles, checkout labels, header chrome toggles) |
| Every Stage 5 prototype control + live split preview | **Incomplete** — no split-screen iframe studio; socials/columns via JSON textarea |

## Language QA

See `docs/LANGUAGE_QA.md` (store + repo). Theme/admin chrome key parity en/uk/ru/pl: PASS. Full pl-pl core pack: **absent** on test shop (theme file only).

## Blocks 1.0.0

1. Stage 6 visual regression (Twig vs locked HTML) — sibling may own; not done here  
2. Architects split-screen / full control surface parity  
3. Marketplace Installer UI upload E2E (browser admin)  
4. Full pl (and optionally ru) **core** language packs for commercial locale switch  
5. Payment module visual pass + order/mail module QA  

## Coordination note

Avoid large global CSS rewrites while Stage 6 screenshot work runs. Checkout changes are scoped under `.nf-checkout` and preserve Bootstrap collapse visibility rules.
