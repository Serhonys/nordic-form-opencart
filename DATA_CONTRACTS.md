# DATA_CONTRACTS — initial (ocStore 3.0.4.1)

**Status:** Stage 1 initial contracts from controller source. Language keys injected by `event/language` are omitted unless assigned explicitly.  
**Engine:** ocStore 3.0.4.1 (`e4b129ee…`). Full key lists: `research/catalog_routes.json` + `PAGE_REGISTRY.md`.

## Global page chrome

Most full pages include:

```
header, footer, column_left, column_right, content_top, content_bottom
breadcrumbs[]: { text, href }
```

Partials are **pre-rendered HTML strings** from `$this->load->controller(...)`, not nested Twig includes of those controllers.

---

## `common/header` → `common/header.twig`

Evidence: `catalog/controller/common/header.php`.

| Key | Type / notes |
|---|---|
| `title`, `base`, `description`, `keywords` | document meta |
| `links`, `styles`, `scripts` | document assets (`scripts` = header bucket) |
| `robots` | ocStore robots meta string |
| `lang`, `direction` | language |
| `name`, `logo`, `telephone` | store |
| `og_url`, `og_image` | ocStore Open Graph |
| `analytics[]` | HTML snippets |
| `text_wishlist`, `text_logged`, `logged` | account state |
| `home`, `wishlist`, `account`, `register`, `login`, `order`, `transaction`, `download`, `logout`, `shopping_cart`, `checkout`, `contact` | URLs |
| `language`, `currency`, `search`, `cart`, `menu` | HTML partials |
| `blog_menu` | HTML or `''` if `configblog_blog_menu` off |

---

## `common/cart` → `common/cart.twig`

| Key | Shape |
|---|---|
| `text_items` | sprintf string (count + total) |
| `products[]` | `cart_id`, `thumb`, `name`, `model`, `option[{name,value,type}]`, `recurring`, `quantity`, `price`, `total`, `href` |
| `vouchers[]` | `key`, `description`, `amount` |
| `totals[]` | `title`, `text` |
| `cart`, `checkout` | URLs |

Refresh endpoint: `common/cart/info` returns same HTML.

---

## `common/menu` → `common/menu.twig`

| Key | Shape |
|---|---|
| `categories[]` | nested category tree with `name`, `href`, `children` (core structure) |

---

## `product/product` → `product/product.twig`

Critical commerce keys (excerpt; 40+ explicit `$data` keys):

| Key | Shape |
|---|---|
| `product_id`, `heading_title`, `model`, `description`, `minimum` | scalars |
| `thumb`, `popup`, `images[]` | `{popup, thumb}` |
| `price`, `special`, `tax` | formatted string or `false` |
| `discounts[]` | `{quantity, price}` |
| `options[]` | see below |
| `attribute_groups` | model attribute groups |
| `manufacturer`, `manufacturers` | name / URL |
| `stock`, `points`, `reward`, `rating`, `reviews` | |
| `products[]` | related products (listing-like) |
| `tags`, `share`, `recurrings`, `captcha` | |
| `review_status`, `review_guest`, `customer_name`, `tab_review` | |

### `options[]` item

```
product_option_id, option_id, name, type, value, required,
product_option_value[]: {
  product_option_value_id, option_value_id, name, image, price, price_prefix
}
```

Types used in default Twig: `select`, `radio`, `checkbox`, `text`, `textarea`, `file`, `date`, `datetime`, `time`.

### Form / AJAX contract (must keep)

```
POST checkout/cart/add
  product_id, quantity, option[product_option_id](+[]), recurring_id?
→ JSON { success?, error:{option:{}, recurring?}, total?, redirect? }

DOM: #button-cart, #input-quantity, input[name=product_id],
     name="option[ID]", #input-optionID
```

---

## Listing products (`category` / `search` / `special` / `manufacturer/info`)

Shared listing keys:

```
products[], sorts[], limits[], sort, order, limit, pagination, results,
compare / text_compare, breadcrumbs, heading_title, thumb?, description?,
text_empty / text_error, header/footer/columns/content_*
```

### Typical `products[]` listing item (category controller pattern)

Built in each listing controller — common fields:

```
product_id, thumb, name, description, price, special, tax, minimum,
rating, href
```

(Exact keys vary slightly by controller; see JSON for per-route lists.)

Category also: `categories[]` refine children.

---

## `checkout/cart` page

```
products[], vouchers[], totals[], weight?, modules[] (cart total modules HTML),
attention?, success?, error_warning?, action, checkout, continue, …
```

Line edit uses `quantity[cart_id]` POST to `checkout/cart/edit`.

---

## `checkout/checkout` shell

```
logged, account, shipping_required,
text_checkout_option|account|payment_address|shipping_address|shipping_method|payment_method|confirm,
error_warning?, breadcrumbs, chrome partials
```

**DOM contract:** `#accordion`, `#collapse-checkout-*`, `#button-account`, `#button-login`, `#button-register`, step `*/save` JSON endpoints. See default `checkout/checkout.twig` embedded JS.

---

## `account/account`

Links: `edit`, `password`, `address`, `wishlist`, `order`, `download`, `recurring`, `reward`, `return`, `transaction`, `newsletter`, `affiliate`, `tracking`, plus `credit_cards[]`, `success?`.

---

## Blog (ocStore)

`blog/article` exposes article fields + related `articles` / `products`, review flags, downloads — **46** explicit keys in extract. Theme package currently lacks blog Twigs → default markup until Stage 2 coverage.

---

## Theme config keys consumed by core

Pattern: `theme_{config_theme}_{suffix}`

Required suffixes used across catalog controllers (non-exhaustive):

```
status, product_limit, product_description_length,
image_{category|thumb|popup|product|additional|related|compare|wishlist|cart|location}_{width|height}
```

NORDIC FORM stores these as `theme_nordic_form_*` (see admin theme controller `keys()`).

---

## Gaps for Stage 2

- Nested shapes for `attribute_groups`, related product arrays, checkout address forms — deepen with per-Twig usage audit.
- Exact `common/menu` children depth fields — re-read `common/menu.php` when implementing mega-menu.
- Payment method Twig contracts — defer to fallback strategy.
- Confirm whether any ocStore blog layout id is wired into `content_*` in a modification layer (stock sources show no special-case).
