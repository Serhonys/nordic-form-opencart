# Custom theme integration points (not a default fork)

Target: commercial **NORDIC FORM** theme for ocStore 3.0.4.1 that ships **independent Twig markup** while remaining cart/checkout/core compatible.

## Hard rules

1. Do **not** copy-paste default Bootstrap markup as the design system. Own grid, components, CSS variables.
2. Do **preserve JS contracts** (form field names, critical element ids, AJAX routes, JSON keys).
3. Prefer **Events + theme extension settings** over OCMOD.
4. Accept **per-template fallback to default** for low-value extension templates (payments, captcha) unless branded.

## Extension packaging (OC3 / ocStore)

```
nordic_form.ocmod.zip
├── install.xml          # metadata only (OK)
└── upload/
    ├── admin/controller/extension/theme/nordic_form.php
    ├── admin/language/.../extension/theme/nordic_form.php
    ├── admin/view/template/extension/theme/nordic_form.twig
    ├── catalog/controller/extension/theme/nordic_form.php   # view event helper
    ├── catalog/controller/extension/module/nordic_*.php
    ├── catalog/view/theme/nordic_form/
    │   ├── stylesheet|javascript|image|...
    │   └── template/**/*.twig
    └── catalog/language/.../extension/...
```

Activation path:

1. Install zip → files on disk.
2. Extensions → Themes → Install NORDIC FORM (`install()` adds event + tables).
3. Edit theme settings (`theme_nordic_form_*`).
4. Settings → store → Theme = `nordic_form`.
5. Clear theme/Twig cache.

## Integration surface map

| Surface | Mechanism | Notes |
|---|---|---|
| Template directory | `config_theme=nordic_form` + `event/theme` | Own Twigs under `nordic_form/template` |
| Global view enrichment | DB event `catalog/view/*/before` → `extension/theme/nordic_form/event` | Inject CSS/JS, config tokens, header variants |
| Theme settings | `setting` keys `theme_nordic_form_*` | Image sizes **must** exist — core controllers read `theme_{config_theme}_image_*` |
| Layout modules | Standard 4 positions | Style module Twigs under `extension/module/*.twig` |
| Header composition | Override `common/header.twig` + partials | Prototypes: AERO + Header Architect |
| Product card partial | Custom `product/nf_card.twig` (already in package) | Include from listings; keep `cart.add` hooks |
| Cart dropdown/drawer | `common/cart.twig` + optional JS | Refresh via `route=common/cart/info` |
| Listing pages | category/search/special/manufacturer Twigs | Consume `products[]` contract |
| PDP | `product/product.twig` | Options/qty/button-cart contracts |
| Checkout | `checkout/*.twig` | Preserve accordion ids or replace JS |
| Account | `account/*.twig` | Mostly presentational |
| Blog (ocStore) | `blog/*.twig` | **Currently missing in package → falls back to default** |
| Extra modules | oneclick, callback, quickview, livesearch, viewed | Own controllers + Twigs |
| Language | theme/module language files | RU/UK/EN as product requires |
| Multi-store | settings per `store_id` | Theme admin already accepts `store_id` |

## Controllers that hard-depend on theme image settings

Any controller calling:

```php
$this->config->get('theme_' . $this->config->get('config_theme') . '_image_…_width')
```

If keys missing → broken `resize()` calls. NORDIC FORM admin `keys()` already defines the required matrix (category, thumb, popup, product, additional, related, compare, wishlist, cart, location) plus `product_limit` / `product_description_length`.

## Prototype → engine mapping

| Prototype (store uploads / repo `references/`) | Engine targets |
|---|---|
| `nordic_form_aero_04.html` | PDP + card language, atmosphere, CTAs; map to `product/product`, `product/nf_card`, listing loops |
| `nordic_form_opencart_header_architect_split_screen.html` | Header schemes/shell/mega/cart styles → `theme_nordic_form_scheme|shell|mega|cart_style|…` driving `common/header`, `menu`, `search`, `cart` |

Prototypes are **design references only** — not Twig. Stage 2+ must re-express them with engine data contracts.

## Anti-fork checklist

- [ ] Zero reliance on default Bootstrap grid classes as layout backbone (optional compatibility layer OK).
- [ ] Own `stylesheet` / tokens; do not require `default/stylesheet/stylesheet.css`.
- [ ] Own `common/header|footer|menu|cart|search` Twigs.
- [ ] Listing + PDP + checkout + cart page covered.
- [ ] Fallback documented for payment/captcha/advertise Twigs.
- [ ] Events used for cross-cutting assets; OCMOD empty.
- [ ] All `theme_nordic_form_image_*` settings populated on install/save.
- [ ] Critical ids/names for cart & checkout verified against Stage 1 contracts.
