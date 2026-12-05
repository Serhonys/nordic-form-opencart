# AJAX & storefront frontend contracts — ocStore 3.0.4.1

## Patterns

1. **JSON endpoints** — `$this->response->addHeader('Content-Type: application/json'); json_encode(...)`.
2. **HTML fragment endpoints** — `$this->response->setOutput($this->load->view(...))` or return controller HTML (`common/cart/info`).
3. **Full page** — setOutput of view including chrome.

## High-traffic theme-touching AJAX

| Route | In | Out |
|---|---|---|
| `checkout/cart/add` | POST product_id, quantity, option… | JSON success/error/total/redirect |
| `checkout/cart/edit` | POST quantity[cart_id] | JSON |
| `checkout/cart/remove` | POST key | JSON |
| `common/cart/info` | — | HTML cart partial |
| `product/product/review` | GET product_id | HTML reviews |
| `product/product/write` | POST review fields | JSON |
| `checkout/{login,register,guest,…}/save` | POST panel fields | JSON errors or success→next panel |
| `checkout/checkout/country` | GET country_id | JSON zones |
| `product/compare/add`, wishlist add | POST/GET product_id | JSON |

Default theme ships `catalog/view/javascript/common.js` with `cart`, `wishlist`, `compare` helpers posting to those routes. A custom theme may replace JS **but must hit the same endpoints** or provide equivalent.

## Assets loading

- Controllers push CSS/JS via `$this->document->addStyle` / `addScript`.
- Header Twig prints `styles` and `scripts` (header); footer prints footer scripts (`common/footer.php` uses `getScripts('footer')`).
- Theme event is the clean place to inject theme CSS/JS globally without OCMOD.

## Captcha / analytics

Rendered as HTML snippets into `$data['captcha']` / `$data['analytics']` from extension controllers — leave hooks in Twig even if styling differs.
