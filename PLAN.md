# PLAN — NORDIC FORM (ocStore 3.0.4.1 focus)

## Stage 1 — Deep technical research (this stage)

- [x] Obtain official ocStore 3.0.4.1 source (tag `v3.0.4.1`)
- [x] Document MVC-L, theme/Twig/Events/OCMOD, layouts, commerce subsystems
- [x] Build catalog route/controller/Twig registry + initial data contracts
- [x] Identify non-fork theme integration points
- [x] Write store docs + copy prototypes into repo `references/`
- [x] Commit research artifacts / open PR

## Stage 2 — Information architecture & design system binding

- Map AERO + Header Architect prototypes → Twig partial tree
- Tokenize CSS variables from prototypes against theme settings (`scheme`, `shell`, `cart_style`, …)
- Gap-fill Twig coverage priority list (blog, missing modules, checkout polish)
- Expand `DATA_CONTRACTS.md` with mega-menu / card / drawer specifics
- Decide RU language pack layout for theme strings
- **No full visual build yet** beyond structural Twig scaffolding decisions

## Stage 3 — Theme implementation on ocStore 3.0.4.1

- Implement/replace Twigs under `packages/opencart3/upload/catalog/view/theme/nordic_form`
- Preserve cart/checkout JS contracts from Stage 1
- Wire event controller for assets + settings injection
- Admin theme settings UI alignment with Header Architect controls
- Build `nordic_form.ocmod.zip`, install on ocStore 3.0.4.1 test shop
- Regression: PDP options, cart AJAX, checkout accordion, multi-currency, SEO links, module positions

## Out of scope until later

- OpenCart 4 package changes (existing `packages/opencart4` is separate line)
- Payment gateway restyling
- Forking/modifying ocStore core PHP
