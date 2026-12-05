# PLAN — NORDIC FORM (ocStore 3.0.4.1 focus)

## Stage 1 — Deep technical research

- [x] ocStore 3.0.4.1 research pack + PR

## Stage 2 — Prototype audit & settings binding

- [x] AERO + Header Architect audits, feature matrix, settings registry
- [ ] Twig IA / DATA_CONTRACTS expansion (continues with Stage 7+)
- [ ] RU language pack layout

## Stage 3 — Design system

- [x] Tokens, components, docs, D6 accent

## Stage 4 — Full HTML storefront

- [x] `prototype/` multi-page store on design-system

## Stage 5 — Theme settings core / Architects (this stage)

- [x] Unified config schema (global, header, product, catalog, footer, checkout)
- [x] Admin Architects UI + split-screen live preview of real prototype pages
- [x] Presets, import/export, section/full reset, draft/publish (localStorage, labeled)
- [x] Multi-store / multi-language keys in schema + persistence contract
- [x] Contracts under `contracts/` (server save **not** claimed until Stage 7–9)

## Stage 6+ — (planned)

- Harden HTML store / QA against Architects
- Further IA / Twig mapping

## Stage 7–9 — Theme implementation on ocStore 3.0.4.1

- Persist published config via `setting` / theme controller (see persistence contract)
- Twig theme under `packages/opencart3/.../nordic_form`
- Preserve cart/checkout JS contracts; zip + install regression

## Out of scope until later

- OpenCart 4 package changes
- Payment gateway restyling
- Forking ocStore core
- Tailwind CDN production dependency
- Claiming server save works before Stage 7–9
