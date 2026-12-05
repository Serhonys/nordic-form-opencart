# TEST REPORT — NORDIC FORM on ocStore 3.0.4.1

**Date:** 2026-12-05 (Europe/Warsaw)  
**Build:** PR #7 / `cursor/ocstore-theme-stages7-9-38b7`  
**Engine:** ocStore 3.0.4.1 local `/home/ubuntu/ocstore-3041`  
**Package:** `dist/nordic_form.ocmod.zip`  
**Status: PRE-RELEASE** — not commercial 1.0.0

## Verdict

Storefront + admin theme are usable on a real ocStore 3.0.4.1 install. Checkout step cards / guest radios pushed closer to Stage 6 HTML while keeping OC accordion/AJAX contracts (`#accordion`, `.panel-body`, `collapse-*`). Theme Architects split-screen studio on server draft/publish. Installer file-path E2E documented. **1.0.0 still blocked.** Checkout CSS scoped under `.nf-checkout` only — avoids PR #8 home/category work.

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

## Checkout TR-05 (this pass)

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
| File-path E2E + uninstall dry-run | PASS |
| Marketplace UI upload | **NOT EXERCISED** |

## Blocks 1.0.0

1. Stage 6 visual regression remaining (home/category/cart TR-06; checkout gate)  
2. Architects full Stage 5 control-surface parity  
3. Marketplace Installer UI upload E2E  
4. Full pl/ru core language packs  
5. Payment/order/mail production QA  

## Coordination note

Checkout changes only under `.nf-checkout` (+ checkout Twigs). No home/category CSS. Still PRE-RELEASE.
