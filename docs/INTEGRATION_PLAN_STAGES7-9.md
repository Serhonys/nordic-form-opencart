# Integration plan — Stages 7–9 (ocStore 3.0.4.1)

**Engine pin:** ocStore `3.0.4.1` / commit `e4b129ee…` only.  
**Visual baseline:** Stage 6 LOCKED (`docs/VISUAL_AUDIT_STAGE6.md`). Do not change visual architecture without `DECISIONS.md`.

## Layer list

| Layer | Role | Location |
|---|---|---|
| 1. Design System | Tokens, base, components (Stage 3/6) | `design-system/css/*` → bundled into theme `stylesheet/nordic.css` |
| 2. HTML Prototype | Locked interaction/reference store | `prototype/` |
| 3. Theme package | Installable OC3/ocStore theme | `theme/ocstore-3.0.4.1/` (canonical); mirrored `packages/opencart3/` |
| 4. Twig storefront | Independent markup from prototype + OC `$data` | `…/catalog/view/theme/nordic_form/template/**` |
| 5. Catalog event | Inject `nf` settings + pre-render product cards | `extension/theme/nordic_form/event` |
| 6. Commerce adapters | Keep core cart/tax/order/checkout; JS contracts | `nordic.js` + core `common.js` |
| 7. Admin settings | Flat keys + JSON draft/publish in `oc_setting` | `admin/controller/extension/theme/nordic_form.php` |
| 8. Compatibility | Fallback to `default` Twig for payment/captcha/etc. | Theme resolution algorithm |

## Packaging

```
theme/ocstore-3.0.4.1/
├── install.xml                 # metadata only (no OCMOD ops)
└── upload/
    ├── admin/…/extension/theme/nordic_form.*
    ├── catalog/controller/extension/theme|module/nordic_*
    ├── catalog/view/theme/nordic_form/{stylesheet,javascript,template}
    └── catalog|admin/language/{en-gb,uk-ua,ru-ru,pl-pl}/…
```

Activation: install files → Extensions → Themes → Install/Edit NORDIC FORM → System → Settings → Theme = `nordic_form` → clear cache.

## Twig from HTML (not default restyle)

| Prototype | Twig |
|---|---|
| Header Architect chrome | `common/header`, `menu`, `search`, `cart`, `language`, `currency` |
| Home sections | `common/home` + layout modules (`featured`/`latest`/`special`) |
| Catalog grid | `product/category`, `search`, `special` + `product/nf_card` |
| AERO PDP | `product/product` |
| Cart page / drawer | `checkout/cart`, `common/cart` |

**ArrayLoader constraint (D8):** ocStore Twig loads one file into `ArrayLoader`, so `{% include %}` of `nf_card` fails. Cards are pre-rendered in the catalog theme event via `$this->load->view('product/nf_card', …)` and exposed as `product.nf_card`.

## Commerce wiring (Stage 9)

| Surface | Contract |
|---|---|
| Add to cart | `POST checkout/cart/add` — `#button-cart`, `option[ID]`, `#input-quantity` |
| Cart refresh | `common/cart/info` → `#cart` |
| Currency / language | `#form-currency` / `#form-language` + core JS |
| Account | header links → `account/*` routes |
| Prices | Server-formatted `$data['price'|'special'|'tax']` only |

## Settings persistence (replaces localStorage claim)

| Key | Content |
|---|---|
| `theme_nordic_form_*` | Flat image sizes + UI toggles (required by core resize) |
| `theme_nordic_form_draft` | Architects JSON draft |
| `theme_nordic_form_config` | Published JSON (catalog reads this) |

Admin AJAX: `extension/theme/nordic_form/saveDraft`, `…/publish`. Saving the theme form also writes both JSON documents.

## Local test install

- Path: `/home/ubuntu/ocstore-3041` (not in git)
- Source: GitHub `ocStore/ocStore` tag `v3.0.4.1`
- DB: MariaDB `ocstore` / user `ocstore`
- Serve: `php -S 127.0.0.1:8080 router.php`

## Out of scope this turn

- Full checkout accordion restyle parity
- Blog Twigs (still fall back to default)
- OpenCart 4 package changes
- Changing Stage 6 visual architecture
