# ARCHITECTURE — NORDIC FORM × ocStore 3.0.4.1 (Stage 1)

## Verdict

NORDIC FORM for ocStore 3.0.4.1 is a **theme extension + independent Twig tree**, not a fork of `default` markup and not an OC4 package. Core MVC-L, cart, checkout, and settings APIs are OpenCart-3-family with ocStore additions (SeoPro, blog, OG/robots, manufacturer layouts, modification editor).

## Source pin

See `research/SOURCE_OF_TRUTH.md`. Engine: **ocStore 3.0.4.1**, commit `e4b129ee…`, Twig **3.21.1**.

## Runtime flow (catalog)

```
index.php → startup.php → framework.php
  Registry + config(default, catalog)
  Event (config action_event)
  Pre-actions: session → startup → error → event → maintenance → seo_url
  Router → controller/{route}
  Loader::view → event theme(500) → language(998) → Twig render
  Response
```

## MVC-L

Documented in `research/MVC-L.md`. Controllers own `$data`; Twig is dumb; language phrases auto-merge; models are Proxy-wrapped for events.

## Theme resolution

Documented in `research/THEME_TWIG_EVENTS_OCMOD.md`.

```
config_theme → directory (or theme_default_directory)
if nordic_form/template/{route}.twig exists → use it
else default/template/{route}.twig
optional design_theme DB override ($code)
```

## Commerce stack

Documented in `research/CATALOG_COMMERCE.md`: multi-store settings overlay, language/currency cookies, SeoPro, `Cart\Cart`, totals/payment/shipping extension discovery, AJAX cart/checkout contracts.

## Package architecture (product repo)

Existing workspace `packages/opencart3/` already scaffolds:

- Theme admin + catalog event controller
- Twig tree under `catalog/view/theme/nordic_form/template` (~70 of 201 default templates covered; rest fall back)
- Modules: oneclick, callback, quickview, livesearch, viewed
- Empty OCMOD operations in `install.xml`

Stage 1 does **not** redesign these; it constrains Stage 2–3 implementation.

## Prototype references

Copied unchanged to repo `references/`:

- `nordic_form_aero_04.html`
- `nordic_form_opencart_header_architect_split_screen.html`

## Doc map

| Doc | Purpose |
|---|---|
| `research/SOURCE_OF_TRUTH.md` | Version pin |
| `research/MVC-L.md` | Engine lifecycle |
| `research/THEME_TWIG_EVENTS_OCMOD.md` | Theme/Events/OCMOD/layouts |
| `research/CATALOG_COMMERCE.md` | Storefront commerce |
| `research/THEME_INTEGRATION_POINTS.md` | Non-fork integration |
| `research/catalog_routes.json` | Full method extract |
| `PAGE_REGISTRY.md` | Route → controller → Twig |
| `DATA_CONTRACTS.md` | View `$data` shapes |
| `PLAN.md` / `PROGRESS.md` / `DECISIONS.md` | Process |

## Stages 7–9 — Theme package (ocStore 3.0.4.1)

Canonical installable theme: **`theme/ocstore-3.0.4.1/`** (also mirrored under `packages/opencart3/`).

Integration plan: `docs/INTEGRATION_PLAN_STAGES7-9.md`.

### Layers

1. Design System (bundled CSS) → 2. Prototype reference → 3. Theme zip tree → 4. Independent Twig → 5. Catalog event (`nf` + cards) → 6. Core commerce JS contracts → 7. Admin `oc_setting` draft/publish → 8. Default Twig fallback.

### Settings

Published Architects document: `theme_nordic_form_config` (JSON). Draft: `theme_nordic_form_draft`. Flat `theme_nordic_form_*` keys remain for image sizes / toggles required by core.

### Languages

Theme chrome strings: `catalog/language/{en-gb,uk-ua,ru-ru,pl-pl}/extension/theme/nordic_form.php`.
