# PAGE_REGISTRY — ocStore 3.0.4.1 catalog

**Engine:** ocStore `3.0.4.1` / commit `e4b129eeb008003c229d5568d4224df6c6b81b35`  
**Extract method:** static parse of `upload/catalog/controller/**/*.php` for `public function` → `$this->load->view(...)` + `$data['…']` keys.  
**Machine dump:** `research/catalog_routes.json` (441 methods).  
**Default Twigs on disk:** 201 under `catalog/view/theme/default/template/`.

## How to read

- **Route** is the catalog `route=` value (`index` method omits `/index`).
- **Twig** paths are view routes (resolved under `template_directory`, `.twig` suffix).
- Controllers without views are AJAX/API/mail helpers — see JSON dump; omitted from focus tables unless noted.
- Language keys merged into views by `event/language` are **not** listed in key counts (only explicit `$data[...]` assignments).

## Coverage summary

| Area | Methods w/ views (focus tables) |
|---|---|
| account / affiliate / blog / checkout / common / error / information / product | see sections |
| extension/module (storefront modules) | listed |
| extension/payment & others | summarized |

## Focus pages (non-payment, non-mail, non-advertise)


## account

| Route | Controller | Method | Twig | Key count |
|---|---|---|---|---|
| `account/account` | `catalog/controller/account/account.php` | `index` | `account/account` | 22 |
| `account/address/delete` | `catalog/controller/account/address.php` | `delete` | `account/address_list`, `account/address_form` | 35 |
| `account/affiliate/getForm` | `catalog/controller/account/affiliate.php` | `getForm` | `account/affiliate` | 30 |
| `account/download` | `catalog/controller/account/download.php` | `index` | `account/download` | 11 |
| `account/edit` | `catalog/controller/account/edit.php` | `index` | `account/edit` | 21 |
| `account/forgotten` | `catalog/controller/account/forgotten.php` | `index` | `account/forgotten` | 11 |
| `account/login` | `catalog/controller/account/login.php` | `index` | `account/login` | 15 |
| `account/logout` | `catalog/controller/account/logout.php` | `index` | `common/success` | 8 |
| `account/newsletter` | `catalog/controller/account/newsletter.php` | `index` | `account/newsletter` | 10 |
| `account/order` | `catalog/controller/account/order.php` | `index` | `account/order_list` | 11 |
| `account/order/info` | `catalog/controller/account/order.php` | `info` | `account/order_info` | 22 |
| `account/password` | `catalog/controller/account/password.php` | `index` | `account/password` | 13 |
| `account/recurring` | `catalog/controller/account/recurring.php` | `index` | `account/recurring_list` | 10 |
| `account/recurring/info` | `catalog/controller/account/recurring.php` | `info` | `account/recurring_info`, `error/not_found` | 21 |
| `account/register` | `catalog/controller/account/register.php` | `index` | `account/register` | 31 |
| `account/reset` | `catalog/controller/account/reset.php` | `index` | `account/reset` | 13 |
| `account/return` | `catalog/controller/account/return.php` | `index` | `account/return_list` | 11 |
| `account/return/add` | `catalog/controller/account/return.php` | `add` | `account/return_form` | 35 |
| `account/return/info` | `catalog/controller/account/return.php` | `info` | `account/return_info`, `error/not_found` | 24 |
| `account/return/success` | `catalog/controller/account/return.php` | `success` | `common/success` | 8 |
| `account/reward` | `catalog/controller/account/reward.php` | `index` | `account/reward` | 12 |
| `account/success` | `catalog/controller/account/success.php` | `index` | `common/success` | 9 |
| `account/tracking` | `catalog/controller/account/tracking.php` | `index` | `account/tracking` | 10 |
| `account/transaction` | `catalog/controller/account/transaction.php` | `index` | `account/transaction` | 13 |
| `account/voucher` | `catalog/controller/account/voucher.php` | `index` | `account/voucher` | 25 |
| `account/voucher/success` | `catalog/controller/account/voucher.php` | `success` | `common/success` | 8 |
| `account/wishlist` | `catalog/controller/account/wishlist.php` | `index` | `account/wishlist` | 10 |

## affiliate

| Route | Controller | Method | Twig | Key count |
|---|---|---|---|---|
| `affiliate/login` | `catalog/controller/affiliate/login.php` | `index` | `affiliate/login` | 16 |
| `affiliate/register` | `catalog/controller/affiliate/register.php` | `index` | `affiliate/register` | 45 |
| `affiliate/success` | `catalog/controller/affiliate/success.php` | `index` | `common/success` | 10 |

## blog

| Route | Controller | Method | Twig | Key count |
|---|---|---|---|---|
| `blog/article` | `catalog/controller/blog/article.php` | `index` | `blog/article`, `error/not_found` | 46 |
| `blog/article/review` | `catalog/controller/blog/article.php` | `review` | `blog/review` | 5 |
| `blog/category` | `catalog/controller/blog/category.php` | `index` | `blog/category`, `error/not_found` | 31 |
| `blog/latest` | `catalog/controller/blog/latest.php` | `index` | `blog/latest` | 33 |
| `blog/menu` | `catalog/controller/blog/menu.php` | `index` | `blog/menu` | 4 |

## checkout

| Route | Controller | Method | Twig | Key count |
|---|---|---|---|---|
| `checkout/cart` | `catalog/controller/checkout/cart.php` | `index` | `checkout/cart`, `error/not_found` | 19 |
| `checkout/checkout` | `catalog/controller/checkout/checkout.php` | `index` | `checkout/checkout` | 18 |
| `checkout/confirm` | `catalog/controller/checkout/confirm.php` | `index` | `checkout/confirm` | 5 |
| `checkout/failure` | `catalog/controller/checkout/failure.php` | `index` | `common/success` | 9 |
| `checkout/guest` | `catalog/controller/checkout/guest.php` | `index` | `checkout/guest` | 19 |
| `checkout/guest_shipping` | `catalog/controller/checkout/guest_shipping.php` | `index` | `checkout/guest_shipping` | 12 |
| `checkout/login` | `catalog/controller/checkout/login.php` | `index` | `checkout/login` | 3 |
| `checkout/payment_address` | `catalog/controller/checkout/payment_address.php` | `index` | `checkout/payment_address` | 7 |
| `checkout/payment_method` | `catalog/controller/checkout/payment_method.php` | `index` | `checkout/payment_method` | 7 |
| `checkout/register` | `catalog/controller/checkout/register.php` | `index` | `checkout/register` | 11 |
| `checkout/shipping_address` | `catalog/controller/checkout/shipping_address.php` | `index` | `checkout/shipping_address` | 8 |
| `checkout/shipping_method` | `catalog/controller/checkout/shipping_method.php` | `index` | `checkout/shipping_method` | 4 |
| `checkout/success` | `catalog/controller/checkout/success.php` | `index` | `common/success` | 10 |

## common

| Route | Controller | Method | Twig | Key count |
|---|---|---|---|---|
| `common/cart` | `catalog/controller/common/cart.php` | `index` | `common/cart` | 6 |
| `common/column_left` | `catalog/controller/common/column_left.php` | `index` | `common/column_left` | 1 |
| `common/column_right` | `catalog/controller/common/column_right.php` | `index` | `common/column_right` | 1 |
| `common/content_bottom` | `catalog/controller/common/content_bottom.php` | `index` | `common/content_bottom` | 1 |
| `common/content_top` | `catalog/controller/common/content_top.php` | `index` | `common/content_top` | 1 |
| `common/currency` | `catalog/controller/common/currency.php` | `index` | `common/currency` | 4 |
| `common/footer` | `catalog/controller/common/footer.php` | `index` | `common/footer` | 16 |
| `common/header` | `catalog/controller/common/header.php` | `index` | `common/header` | 37 |
| `common/home` | `catalog/controller/common/home.php` | `index` | `common/home` | 6 |
| `common/language` | `catalog/controller/common/language.php` | `index` | `common/language` | 4 |
| `common/maintenance` | `catalog/controller/common/maintenance.php` | `index` | `common/maintenance` | 4 |
| `common/menu` | `catalog/controller/common/menu.php` | `index` | `common/menu` | 1 |
| `common/search` | `catalog/controller/common/search.php` | `index` | `common/search` | 2 |

## error

| Route | Controller | Method | Twig | Key count |
|---|---|---|---|---|
| `error/not_found` | `catalog/controller/error/not_found.php` | `index` | `error/not_found` | 8 |

## extension

| Route | Controller | Method | Twig | Key count |
|---|---|---|---|---|
| `extension/captcha/basic` | `catalog/controller/extension/captcha/basic.php` | `index` | `extension/captcha/basic` | 2 |
| `extension/captcha/google` | `catalog/controller/extension/captcha/google.php` | `index` | `extension/captcha/google` | 3 |
| `extension/module/account` | `catalog/controller/extension/module/account.php` | `index` | `extension/module/account` | 17 |
| `extension/module/amazon_login` | `catalog/controller/extension/module/amazon_login.php` | `index` | `extension/module/amazon_login` | 9 |
| `extension/module/amazon_login/error` | `catalog/controller/extension/module/amazon_login.php` | `error` | `extension/module/amazon_login_error`, `extension/payment/amazon_login_pay_generic` | 11 |
| `extension/module/amazon_pay` | `catalog/controller/extension/module/amazon_pay.php` | `index` | `extension/module/amazon_login` | 9 |
| `extension/module/banner` | `catalog/controller/extension/module/banner.php` | `index` | `extension/module/banner` | 2 |
| `extension/module/bestseller` | `catalog/controller/extension/module/bestseller.php` | `index` | `extension/module/bestseller` | 1 |
| `extension/module/blog_category` | `catalog/controller/extension/module/blog_category.php` | `index` | `extension/module/blog_category` | 4 |
| `extension/module/blog_featured` | `catalog/controller/extension/module/blog_featured.php` | `index` | `extension/module/blog_featured` | 1 |
| `extension/module/blog_latest` | `catalog/controller/extension/module/blog_latest.php` | `index` | `extension/module/blog_latest` | 1 |
| `extension/module/carousel` | `catalog/controller/extension/module/carousel.php` | `index` | `extension/module/carousel` | 2 |
| `extension/module/category` | `catalog/controller/extension/module/category.php` | `index` | `extension/module/category` | 3 |
| `extension/module/featured` | `catalog/controller/extension/module/featured.php` | `index` | `extension/module/featured` | 1 |
| `extension/module/featured_article` | `catalog/controller/extension/module/featured_article.php` | `index` | `extension/module/featured_article` | 2 |
| `extension/module/featured_product` | `catalog/controller/extension/module/featured_product.php` | `index` | `extension/module/featured_product` | 1 |
| `extension/module/filter` | `catalog/controller/extension/module/filter.php` | `index` | `extension/module/filter` | 3 |
| `extension/module/google_hangouts` | `catalog/controller/extension/module/google_hangouts.php` | `index` | `extension/module/google_hangouts` | 1 |
| `extension/module/html` | `catalog/controller/extension/module/html.php` | `index` | `extension/module/html` | 2 |
| `extension/module/information` | `catalog/controller/extension/module/information.php` | `index` | `extension/module/information` | 3 |
| `extension/module/latest` | `catalog/controller/extension/module/latest.php` | `index` | `extension/module/latest` | 1 |
| `extension/module/laybuy_layout` | `catalog/controller/extension/module/laybuy_layout.php` | `index` | `extension/module/laybuy_layout` | 1 |
| `extension/module/paypal_smart_button` | `catalog/controller/extension/module/paypal_smart_button.php` | `index` | `extension/module/paypal_smart_button` | 27 |
| `extension/module/paypal_smart_button/confirmOrder` | `catalog/controller/extension/module/paypal_smart_button.php` | `confirmOrder` | `extension/module/paypal_smart_button/confirm` | 29 |
| `extension/module/paypal_smart_button/paymentAddress` | `catalog/controller/extension/module/paypal_smart_button.php` | `paymentAddress` | `extension/module/paypal_smart_button/payment_address` | 4 |
| `extension/module/paypal_smart_button/shippingAddress` | `catalog/controller/extension/module/paypal_smart_button.php` | `shippingAddress` | `extension/module/paypal_smart_button/shipping_address` | 3 |
| `extension/module/pilibaba_button` | `catalog/controller/extension/module/pilibaba_button.php` | `index` | `extension/module/pilibaba_button` | 1 |
| `extension/module/pp_braintree_button` | `catalog/controller/extension/module/pp_braintree_button.php` | `index` | `extension/module/pp_braintree_button` | 8 |
| `extension/module/sagepay_direct_cards` | `catalog/controller/extension/module/sagepay_direct_cards.php` | `index` | `extension/module/sagepay_direct_cards` | 1 |
| `extension/module/sagepay_server_cards` | `catalog/controller/extension/module/sagepay_server_cards.php` | `index` | `extension/module/sagepay_server_cards` | 1 |
| `extension/module/slideshow` | `catalog/controller/extension/module/slideshow.php` | `index` | `extension/module/slideshow` | 2 |
| `extension/module/special` | `catalog/controller/extension/module/special.php` | `index` | `extension/module/special` | 1 |
| `extension/module/store` | `catalog/controller/extension/module/store.php` | `index` | `extension/module/store` | 2 |
| `extension/total/coupon` | `catalog/controller/extension/total/coupon.php` | `index` | `extension/total/coupon` | 1 |
| `extension/total/reward` | `catalog/controller/extension/total/reward.php` | `index` | `extension/total/reward` | 3 |
| `extension/total/shipping` | `catalog/controller/extension/total/shipping.php` | `index` | `extension/total/shipping` | 5 |
| `extension/total/voucher` | `catalog/controller/extension/total/voucher.php` | `index` | `extension/total/voucher` | 1 |
| `extension/total/voucher/send` | `catalog/controller/extension/total/voucher.php` | `send` | `mail/voucher` | 10 |

## information

| Route | Controller | Method | Twig | Key count |
|---|---|---|---|---|
| `information/contact` | `catalog/controller/information/contact.php` | `index` | `information/contact` | 26 |
| `information/contact/success` | `catalog/controller/information/contact.php` | `success` | `common/success` | 9 |
| `information/information` | `catalog/controller/information/information.php` | `index` | `information/information`, `error/not_found` | 11 |
| `information/sitemap` | `catalog/controller/information/sitemap.php` | `index` | `information/sitemap` | 20 |

## product

| Route | Controller | Method | Twig | Key count |
|---|---|---|---|---|
| `product/category` | `catalog/controller/product/category.php` | `index` | `product/category`, `error/not_found` | 23 |
| `product/compare` | `catalog/controller/product/compare.php` | `index` | `product/compare` | 12 |
| `product/manufacturer` | `catalog/controller/product/manufacturer.php` | `index` | `product/manufacturer_list` | 9 |
| `product/manufacturer/info` | `catalog/controller/product/manufacturer.php` | `info` | `product/manufacturer_info`, `error/not_found` | 22 |
| `product/product` | `catalog/controller/product/product.php` | `index` | `product/product`, `error/not_found` | 40 |
| `product/product/review` | `catalog/controller/product/product.php` | `review` | `product/review` | 3 |
| `product/search` | `catalog/controller/product/search.php` | `index` | `product/search` | 23 |
| `product/special` | `catalog/controller/product/special.php` | `index` | `product/special` | 18 |


## extension/module (storefront)

| Route | Twig | Keys |
|---|---|---|
| `extension/module/account` | `extension/module/account` | 17 |
| `extension/module/amazon_login` | `extension/module/amazon_login` | 9 |
| `extension/module/amazon_login/error` | `extension/module/amazon_login_error`, `extension/payment/amazon_login_pay_generic` | 11 |
| `extension/module/amazon_pay` | `extension/module/amazon_login` | 9 |
| `extension/module/banner` | `extension/module/banner` | 2 |
| `extension/module/bestseller` | `extension/module/bestseller` | 1 |
| `extension/module/blog_category` | `extension/module/blog_category` | 4 |
| `extension/module/blog_featured` | `extension/module/blog_featured` | 1 |
| `extension/module/blog_latest` | `extension/module/blog_latest` | 1 |
| `extension/module/carousel` | `extension/module/carousel` | 2 |
| `extension/module/category` | `extension/module/category` | 3 |
| `extension/module/featured` | `extension/module/featured` | 1 |
| `extension/module/featured_article` | `extension/module/featured_article` | 2 |
| `extension/module/featured_product` | `extension/module/featured_product` | 1 |
| `extension/module/filter` | `extension/module/filter` | 3 |
| `extension/module/google_hangouts` | `extension/module/google_hangouts` | 1 |
| `extension/module/html` | `extension/module/html` | 2 |
| `extension/module/information` | `extension/module/information` | 3 |
| `extension/module/latest` | `extension/module/latest` | 1 |
| `extension/module/laybuy_layout` | `extension/module/laybuy_layout` | 1 |
| `extension/module/paypal_smart_button` | `extension/module/paypal_smart_button` | 27 |
| `extension/module/paypal_smart_button/confirmOrder` | `extension/module/paypal_smart_button/confirm` | 29 |
| `extension/module/paypal_smart_button/paymentAddress` | `extension/module/paypal_smart_button/payment_address` | 4 |
| `extension/module/paypal_smart_button/shippingAddress` | `extension/module/paypal_smart_button/shipping_address` | 3 |
| `extension/module/pilibaba_button` | `extension/module/pilibaba_button` | 1 |
| `extension/module/pp_braintree_button` | `extension/module/pp_braintree_button` | 8 |
| `extension/module/sagepay_direct_cards` | `extension/module/sagepay_direct_cards` | 1 |
| `extension/module/sagepay_server_cards` | `extension/module/sagepay_server_cards` | 1 |
| `extension/module/slideshow` | `extension/module/slideshow` | 2 |
| `extension/module/special` | `extension/module/special` | 1 |
| `extension/module/store` | `extension/module/store` | 2 |

## extension/payment (summary)

70 payment controller methods render Twig (gateway UIs). Prefer default fallback unless branding required. Full list in `research/catalog_routes.json`.

## AJAX / JSON-heavy routes (no Twig)

Examples themes must still honor:

| Route | Role |
|---|---|
| `checkout/cart/add` | Add to cart JSON |
| `checkout/cart/edit` | Update qty |
| `checkout/cart/remove` | Remove line |
| `common/cart/info` | Header cart HTML refresh |
| `product/product/write` | Review submit JSON |
| `account/*/…` country helpers | Zone JSON |
| `checkout/*/save` | Checkout step JSON |
| `api/*` | Headless API (24 methods) |

## ocStore blog routes

| Route | Twig |
|---|---|
| `blog/article` | `blog/article`, `error/not_found` |
| `blog/article/review` | `blog/review` |
| `blog/category` | `blog/category`, `error/not_found` |
| `blog/latest` | (see JSON) |
| `blog/menu` | `blog/menu` (partial) |
