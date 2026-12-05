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
- [ ] Map prototypes → Twig partial tree (continues alongside Stage 4+)
- [ ] Expand `DATA_CONTRACTS.md` with mega-menu / card / drawer specifics
- [ ] Decide RU language pack layout for theme strings

## Stage 3 — Design system (this stage)

- [x] Resolve accent conflict (D6: unified ink/forest/crimson/azure)
- [x] CSS design tokens (color, type, space, grid, radius, border, shadow, breakpoints, motion)
- [x] Reusable category-agnostic component library
- [x] Interactive component documentation page(s)
- [x] `DESIGN_SYSTEM.md` (repo + Project store)
- [ ] Do **not** start full HTML store (Stage 4)

## Stage 4 — Full HTML storefront (next)

- Multi-page static HTML store using `design-system/` tokens/components
- Preserve prototype aesthetics (no Bootstrap-card simplification)
- Wire demo interactions without claiming OC server authority for price/tax

## Stage 5 — Theme implementation on ocStore 3.0.4.1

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
- Tailwind CDN as production dependency
