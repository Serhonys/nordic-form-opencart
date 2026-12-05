# Language QA — NORDIC FORM theme (ocStore 3.0.4.1)

**Date:** 2026-12-05 (Europe/Warsaw)  
**Scope:** Theme + admin chrome strings only. No Lighthouse / invented scores.

## Theme chrome key parity

Catalog `extension/theme/nordic_form.php` — **35 keys** each in `en-gb`, `uk-ua`, `ru-ru`, `pl-pl` (parity vs en-gb: complete).

Admin `extension/theme/nordic_form.php` — **49 keys** each in `en-gb`, `uk-ua`, `ru-ru`, `pl-pl` (parity vs en-gb: complete; includes Architects studio: unsaved, live preview, viewport labels).

## Shop language packs (engine)

| Code | Present under `catalog/language/` | Notes |
|---|---|---|
| `uk-ua` | Yes (ocStore demo default) | Full core UI |
| `en-gb` | Yes | Full core UI |
| `ru-ru` | Theme files only on this VM after theme deploy | **No full ocStore ru pack installed in test shop** |
| `pl-pl` | Theme chrome only (**1** PHP file: our theme file) | **No full Polish catalog/admin language pack** — core routes (cart buttons, account, checkout steps from OC language) will fall back or show missing keys if store language is switched to pl-pl without installing a pack |

## What works today

- With store language `uk-ua` / `en-gb`: theme chrome (header/footer/PDP/search/cookie/one-click) resolves from language files (no sampled Russian hard-codes on uk storefront).
- Architects admin strings exist in all four codes when that admin language is active.

## Gaps (honest)

1. **pl-pl storefront is not commercially ready** without installing a full Polish OpenCart/ocStore language pack for core strings.
2. **ru-ru** same caveat on this test VM unless a full pack is added.
3. Module admin languages (oneclick/callback) not fully translated to pl/uk beyond en/ru copies where present.
4. Checkout step titles come from **core** `checkout/checkout` language — not theme files; quality depends on installed pack.
5. No automated screenshot/locale matrix; no performance scores claimed.

## Recommendation toward 1.0.0

Ship theme with en/uk/ru/pl **theme+admin chrome**; document that merchants must install matching core language packs for pl/ru. Optionally vendor a known-good pl-pl pack as a separate download — out of scope for this PR unless product asks.
