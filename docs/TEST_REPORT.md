# TEST REPORT — NORDIC FORM on ocStore 3.0.4.1

**Date:** 2026-12-05 (Europe/Warsaw)  
**Build:** PR #7 / `cursor/ocstore-theme-stages7-9-38b7` (includes merged PR #8 tip)  
**Engine:** ocStore 3.0.4.1 local `/home/ubuntu/ocstore-3041`  
**Package:** `dist/nordic_form.ocmod.zip`  
**Status: PRE-RELEASE** — **not** commercial 1.0.0

## Verdict

Usable PRE-RELEASE on real ocStore 3.0.4.1. PR #8 tip merged (TR-03/04/06/07). Checkout TR-05 pushed again (Stage 6-like aside empty/filled summary + step cards/`nf-radio`); OC accordion contracts kept. **COD guest order succeeded.** Marketplace Installer **UI upload exercised.** Visual 1.0.0 gate still **FAIL** mainly on TR-05 residual Bootstrap accordion shell / payment-module markup vs Stage 6 HTML — full PASS would need redesigning payment module twigs beyond COD/free_checkout chrome. Still PRE-RELEASE.

## Smoke (storefront)

| Check | Result |
|---|---|
| Theme active | PASS |
| Home / category / PDP / cart | PASS (PR #8 composition) |
| PDP required options reject bare ATC | PASS |
| Simple ATC JSON success | PASS |
| Checkout `#accordion` / `.panel-body` / `collapse-*` + step cards / `nf-radio` | PASS |
| Checkout aside filled (lines + totals) | PASS — store `media/checkout-filled-1440.png` |
| Empty cart → `/checkout/checkout` | **Redirects to cart** (OC core) — Stage 6 empty-accordion demo not reachable without redesigning OC guard |
| Guest checkout → shipping → COD → confirm → success | **PASS** — `oc_order` #1, payment «Оплата при доставці», status 1 |
| Currency / language forms | PASS |
| Blog latest NF | PASS |
| Account guest → login | PASS (302 expected) |

## Checkout TR-05

| Check | Result |
|---|---|
| Numbered step heads (`N · label`) | PASS (strips OC “Step/Крок N:” prefix after AJAX) |
| Card gap / radius / border vs Bootstrap chrome | PASS under `.nf-checkout` |
| Guest/register `nf-radio` + shipping/payment radios | PASS |
| Aside empty vs filled composition | PASS when cart has items; empty path is OC cart redirect |
| `is-open` sync with Bootstrap collapse | PASS |
| `#accordion` / `.panel-body` / collapse ids | PASS (unchanged contracts) |
| COD / free_checkout NF button twigs | PASS (AJAX confirm contracts kept) |
| Residual Bootstrap `.panel` accordion shell | **Unavoidable** for OC step AJAX without rewriting checkout JS contracts |
| Other payment modules (bank_transfer, etc.) | Default theme twigs — Bootstrap `.buttons`/`.pull-right` remain unless each module is themed |
| Full Stage 6 screenshot gate | **FAIL / open** — not claimed PASS |

## Architects admin

| Check | Result |
|---|---|
| Split-screen + server draft/publish + iframe | PASS |
| Full Stage 5 control chrome | Incomplete |

## Installer E2E

| Check | Result |
|---|---|
| Zip structure (`install.xml` + `upload/`) | PASS |
| Extract + deploy upload/ (Installer-equivalent) | PASS |
| `oc_extension_install` + `oc_extension_path` bookkeeping | PASS |
| Theme event activate + home renders | PASS (event must be present) |
| Uninstall dry-run (event/extension/paths; **no** table wipe) | PASS (documented) |
| Admin UI Marketplace → Installer multipart upload | **PASS** — logged in admin; upload control present; zip accepted; history shows `nordic_form.ocmod.zip`; evidence store `media/admin-installer.png` |

## Order / mail

| Check | Result |
|---|---|
| COD place order (guest) | **PASS** — order_id 1, `checkout/success` |
| free_checkout | Available only when cart total ≤ 0 — not used for paid smoke |
| Mail engine | `config_mail_engine=mail`, order alert enabled, SMTP empty |
| Outbound mail delivery | **NOT VERIFIED** on this VM (no SMTP / no MTA proof) |

## Visual parity (Stage 6)

| Check | Result |
|---|---|
| Live ocStore Twig screenshots vs HTML baseline | **RUN** — `docs/VISUAL_REGRESSION_TWIG.md`, store `media/twig-regression/` |
| 1.0.0 visual gate | **FAIL** (TR-05 residual) |
| Mega closed by default | PASS (TR-01) |
| NORDIC FORM wordmark (no default ocStore logo) | PASS (TR-02) |
| Home modular sections | **PASS** structure (TR-03 on PR #8) |
| Category NF filters/chips/toolbar | **PASS** structure (TR-04 on PR #8) |
| Cart empty-state + coupon/shipping/gift | **PASS** structure (TR-06 on PR #8) |
| PDP AERO shell + OC→NF option chrome | **PASS** structure (TR-07 on PR #8) |
| Checkout step cards + guest radios (TR-05) | **Improved** — full Stage 6 screenshot gate still open |

## Language QA

See `docs/LANGUAGE_QA.md` (store + repo). Theme/admin chrome key parity en/uk/ru/pl: PASS. Full pl-pl core pack: **absent** on test shop (theme file only).

## Blocks 1.0.0

1. TR-05 full Stage 6 screenshot PASS (Bootstrap accordion + non-themed payment modules)  
2. Architects full Stage 5 control-surface parity  
3. Full pl/ru **core** language packs  
4. Mail delivery proof (SMTP or captured message)  
5. Broader payment-module visual QA beyond COD/free_checkout  

## Coordination note

PR #8 tip fast-forwarded into #7. Checkout stays under `.nf-checkout`. Payment modules: theming every `extension/payment/*` Twig is required for full visual PASS — documented as residual. **Do not claim 1.0.0.**
