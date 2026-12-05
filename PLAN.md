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

## Stage 5 — Theme implementation on ocStore 3.0.4.1

- Implement/replace Twigs under `packages/opencart3/upload/catalog/view/theme/nordic_form`
- Match Stage 6 locked visual baseline
- Persist architect settings via `setting` table
- Preserve cart/checkout JS contracts from Stage 1
- Build `nordic_form.ocmod.zip`, install on ocStore 3.0.4.1 test shop
- Regression: PDP options, cart AJAX, checkout accordion, multi-currency, SEO links

## Out of scope until later

- OpenCart 4 package changes
- Payment gateway restyling
- Forking/modifying ocStore core PHP
- Tailwind CDN as production dependency
