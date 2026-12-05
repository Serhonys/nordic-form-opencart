# Catalog commerce subsystems — ocStore 3.0.4.1

## Multi-store

Evidence: `catalog/controller/startup/startup.php` lines 16–45.

1. Match `HTTP_HOST` + path against `store.url` / `store.ssl`.
2. Or force `store_id` via query.
3. Default `config_store_id = 0` (primary).
4. Load `setting` rows where `store_id IN (0, current)` ordered ASC — **store-specific values override store 0**.

Theme implication: `theme_nordic_form_*` and `config_theme` are per-store settings. Image CDN/base URLs come from `config_url` / `config_ssl`.

## Language

Resolution order in `startup/startup.php`: session → cookie → `Accept-Language` locale match → `config_language`.

Sets `Language` object and `config_language_id`. Catalog language packs: folders under `catalog/language/{code}/`. Controllers load route-named files (`product/product.php` language, etc.). View event merges phrases into Twig context.

Theme may ship `catalog/language/{en-gb,ru-ru,uk-ua}/extension/theme/nordic_form.php` (and module langs) without replacing core packs.

## Multi-currency

Same startup: session → cookie → `config_currency`. Registry gets `Cart\Currency`. Formatted prices in views are already strings from controllers (`$this->currency->format(...)`). Theme must not re-format unless calling the library.

`common/currency` partial is HTML embedded in header `$data['currency']`.

## SEO URL + SeoPro

`startup/seo_url.php` (+ `system/library/seopro.php`):

- If `config_seo_url`, registers URL rewrite on `Url`.
- Decodes `_route_` keywords via `seo_url` table filtered by **current `store_id`**.
- Maps `product_id`, `category_id`→`path`, `manufacturer_id`, `information_id`, or free-form query→`route`.
- When `config_seo_pro`: `SeoPro::prepareRoute` + `validate` (canonical / duplicate URL control — ocStore-specific).

Theme must use `$this->url->link(...)` outputs already in `$data` (`href` fields); do not hardcode `index.php?route=`.

## Cache

- Config: `cache_engine` (file/apc/mem/memcached), `cache_expire` (`system/config/default.php`).
- Twig template cache directory when enabled; catalog sets `template_cache` from `developer_theme` setting in startup.
- Image cache via `model/tool/image` resize into `image/cache/`.
- OCMOD refresh + theme developer mode affect what merchants clear after theme install.

## Cart library

`system/library/cart/cart.php` (`Cart\Cart`):

| Method | Role |
|---|---|
| `getProducts()` | Hydrate cart rows + options + prices |
| `add($product_id, $qty, $option, $recurring_id)` | Persist to `cart` table |
| `update` / `remove` / `clear` | Mutations |
| `getSubTotal` / `getTaxes` / `getTotal` / `getWeight` | Totals inputs |
| `hasShipping` / `hasDownload` / `hasStock` | Checkout gates |

Options stored JSON in DB; types handled: `select`, `radio`, `checkbox`, `text`, `textarea`, `file`, `date`, `datetime`, `time` (same family as product page).

### AJAX add-to-cart contract

`checkout/cart/add` expects POST:

- `product_id` (int)
- `quantity` (int, default 1)
- `option[product_option_id]` (+ `[]` for checkbox)
- optional `recurring_id`

JSON response keys used by default JS: `error.option`, `error.recurring`, `success`, `total`, `redirect`.

**Stable DOM/JS ids themes must preserve** (from default `product/product.twig`):

- `#button-cart`, `#input-quantity`, `input[name="product_id"]`
- `name="option[{product_option_id}]"` / `id="input-option…" `
- Global helpers in `common.js`: `cart.add`, `wishlist.add`, `compare.add`
- Header cart refresh often hits `common/cart/info` (returns HTML of `common/cart`).

## Checkout

`checkout/checkout` renders shell with accordion collapse ids that **checkout.js depends on**:

- `#accordion`
- `#collapse-checkout-option`
- `#collapse-payment-address`
- `#collapse-shipping-address`
- `#collapse-shipping-method`
- `#collapse-payment-method`
- `#collapse-checkout-confirm`
- Buttons: `#button-account`, `#button-login`, `#button-register`, … (delegate handlers in Twig-embedded JS)

Child routes load HTML fragments via AJAX into those panels: `checkout/login`, `register`, `guest`, `payment_address`, `shipping_address`, `shipping_method`, `payment_method`, `confirm`, etc.

Custom theme may restyle panels but must keep ids / fragment endpoints or replace JS in lockstep.

## Options, attributes, discounts

Product controller builds:

- `$data['options'][]` with `product_option_id`, `product_option_value[]` (`product_option_value_id`, `name`, `image`, `price`, `price_prefix`), `type`, `required`, …
- `$data['attribute_groups']` from `getProductAttributes`
- `$data['discounts'][]` with `quantity`, `price` (formatted)
- `$data['special']`, `$data['price']`, `$data['tax']` (formatted or false)

## Taxes

`Cart\Tax` initialized in startup from shipping/payment/store addresses. Controllers call `$this->tax->calculate(...)` before currency format. Totals extensions include `extension/total/tax`.

## Payment / shipping

- Shipping: `model_setting_extension->getExtensions('shipping')` → `model_extension_shipping_{code}->getQuote($address)` if `shipping_{code}_status`.
- Payment: totals computed first; then `getExtensions('payment')` → `getMethod($address, $total)` if `payment_{code}_status`.
- Confirm step embeds payment controller output.
- Themes rarely override every `extension/payment/*.twig`; fallback to default is acceptable for gateways, with CSS scoping.

## Totals pipeline

Ordered active `total_*` extensions mutate `{totals, taxes, total}` by reference (`common/cart.php`, checkout confirm, etc.): `sub_total`, `shipping`, `tax`, `total`, `coupon`, `voucher`, `reward`, …

## Extension install / update

Admin marketplace:

- `marketplace/installer` — upload zip, copy `upload/` into tree, process `install.xml`.
- Extension type lists under `marketplace/extension&type=…` (module, theme, payment, shipping, total, …).
- Theme `install()` / `uninstall()` methods on admin theme controller register Events + tables.
- Modification refresh required only when OCMOD XML changes files.
- Updates: replace files via new zip; re-run install hooks carefully (idempotent `CREATE TABLE IF NOT EXISTS` / delete+add events by code).
