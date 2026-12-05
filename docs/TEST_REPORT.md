# TEST REPORT — NORDIC FORM on ocStore 3.0.4.1

**Date:** 2026-12-05 (Europe/Warsaw)  
**Build:** PR #7 / `cursor/ocstore-theme-stages7-9-38b7`  
**Engine:** ocStore 3.0.4.1 local `/home/ubuntu/ocstore-3041`  
**Package:** `dist/nordic_form.ocmod.zip`  
**Status: PRE-RELEASE** — not commercial 1.0.0

## Verdict

Storefront + admin theme are usable on a real ocStore 3.0.4.1 install. Checkout uses NORDIC FORM step composition while keeping OC accordion/AJAX contracts. Theme Architects now has a **split-screen studio** (settings panel + real storefront iframe, desktop/tablet/mobile, unsaved indicator) wired to **server** draft/publish with tokenized draft preview (`?nf_preview=`). Installer file-path E2E + uninstall dry-run documented. **1.0.0 still blocked** (see below). Visual Twig↔Stage 6 regression may be owned by a sibling worker — this report does not claim screenshot parity. Admin CSS/JS are scoped under `#nf-architects-studio`; no shared storefront CSS rewrite for this pass.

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

## Architects admin (split-screen)

| Check | Result |
|---|---|
| Studio shell (settings + preview) | PASS — `#nf-architects-studio` |
| Viewport toggles desktop/tablet/mobile | PASS (frame shell `data-vp`) |
| Unsaved vs published badge | PASS (client compare draft↔published baseline) |
| Draft/publish → `theme_nordic_form_draft` / `_config` | PASS (server AJAX) |
| Real theme iframe pages (home/category/PDP/cart/checkout/special/account) | PASS (catalog routes + sample IDs) |
| Draft preview via `nf_preview` token | PASS — draft brand applied only with matching token; published home unchanged |
| Soft-save draft + iframe reload | Implemented (debounced) |
| Field map vs SETTINGS_REGISTRY | Expanded; socials/columns still JSON textarea |
| Full Stage 5 control chrome (pills/toggles parity) | **Incomplete** — closer, not 1:1 prototype UI |
| Requires `catalog/view/*/before` event `nordic_form` | Confirmed — re-registered on test shop when missing |

## Installer E2E

| Check | Result |
|---|---|
| Zip structure (`install.xml` + `upload/`) | PASS |
| Extract + deploy upload/ (Installer-equivalent) | PASS |
| `oc_extension_install` + `oc_extension_path` bookkeeping | PASS |
| Theme event activate + home renders | PASS (event must be present) |
| Uninstall dry-run (event/extension/paths; **no** table wipe) | PASS (documented) |
| Admin UI Extensions → Installer multipart upload | **NOT EXERCISED** (needs browser admin session) |

## Language QA

See `docs/LANGUAGE_QA.md` (store + repo). Theme/admin chrome key parity en/uk/ru/pl: PASS (new Architects studio strings added). Full pl-pl core pack: **absent** on test shop (theme file only).

## Blocks 1.0.0

1. Stage 6 visual regression (Twig vs locked HTML) — sibling may own; not done here  
2. Architects full Stage 5 control-surface parity (remaining pill/toggle chrome + non-JSON structured socials/columns)  
3. Marketplace Installer UI upload E2E (browser admin)  
4. Full pl (and optionally ru) **core** language packs for commercial locale switch  
5. Payment module visual pass + order/mail module QA  

## Coordination note

Avoid large global CSS rewrites while Stage 6 screenshot work runs. Architects changes are admin-scoped (`nordic_architects.css` / `#nf-architects-studio`). Catalog preview banner is injected via `nordic.js` inline styles when `data-nf-preview=1` only. Checkout changes remain scoped under `.nf-checkout`.
