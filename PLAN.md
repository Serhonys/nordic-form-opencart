# PLAN — NORDIC FORM (ocStore 3.0.4.1 focus)

## Stage 1 — Deep technical research

- [x] Obtain official ocStore 3.0.4.1 source (tag `v3.0.4.1`)
- [x] Document MVC-L, theme/Twig/Events/OCMOD, layouts, commerce subsystems
- [x] Build catalog route/controller/Twig registry + initial data contracts
- [x] Identify non-fork theme integration points
- [x] Write store docs + copy prototypes into repo `references/`
- [x] Commit research artifacts / open PR

## Stage 2 — Prototype audit & settings binding

- [x] Audit AERO 04 + Header Architect prototypes (read-only)
- [x] Feature matrix (preserved / extended / integration / limits)
- [x] Settings registry from prototype state
- [ ] Map prototypes → Twig partial tree (continues alongside Stage 5)
- [ ] Expand `DATA_CONTRACTS.md` with mega-menu / card / drawer specifics
- [ ] Decide RU language pack layout for theme strings

## Stage 3 — Design system

- [x] Resolve accent conflict (D6: unified ink/forest/crimson/azure)
- [x] CSS design tokens + component library + interactive docs
- [x] `DESIGN_SYSTEM.md` (repo + Project store)

## Stage 4 — Full HTML storefront

- [x] `prototype/` multi-page store reusing `design-system/`
- [x] Global chrome: Header Architect layouts/mega/mobile, footer, search, locale, account, cart, wishlist, compare, cookie, toasts
- [x] Home modular sections
- [x] Catalog filters/sort/pagination/grid-list
- [x] PDP from AERO (options, gallery modes, demo price note, mobile buy bar, blueprint)
- [x] Cart, checkout, account suite, info, blog, 404, maintenance, architect demo
- [x] Shared mock-data catalog
- [x] No OpenCart Twig yet; no Stage 5 server persistence

## Stage 6 — Visual / functional baseline lock

- [x] Playwright audit at 1920–320
- [x] Screenshots in `screenshots/stage6/` + Project `media/stage6/`
- [x] User-facing `docs/VISUAL_AUDIT_STAGE6.md`
- [x] Critical overflow / blank-card / overlay / cookie fixes
- [x] Visual baseline **LOCKED** (no Twig yet)

## Stages 7–9 — ocStore Twig theme + commerce wiring

- [x] Architecture layers + `docs/INTEGRATION_PLAN_STAGES7-9.md`
- [x] Scaffold `theme/ocstore-3.0.4.1/` (canonical) + mirror `packages/opencart3/`
- [x] Local ocStore 3.0.4.1 install for smoke tests
- [x] Independent Twig: header/footer/home/category/product(AERO)/cart/search + card helper
- [x] Wire cart add, currency/language forms, account links; server prices
- [x] Admin `oc_setting` draft/publish JSON (+ flat image keys)
- [x] Theme language files uk/en/pl/ru
- [ ] Checkout accordion full visual parity
- [ ] Blog Twigs
- [ ] `nordic_form.ocmod.zip` packaging + Stage 6 screenshot regression

## Out of scope until later

- OpenCart 4 package changes
- Payment gateway restyling
- Forking/modifying ocStore core PHP
- Tailwind CDN as production dependency
- Changing Stage 6 visual architecture without DECISIONS.md

