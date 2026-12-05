# DECISIONS

## D1 — Engine pin: ocStore 3.0.4.1 only for Stage 1 conclusions

- **Decision:** All architecture claims cite ocStore tag `v3.0.4.1` / commit `e4b129ee…`.
- **Why:** Assignment forbids mixing OC2/OC4 architecture into conclusions.
- **Implication:** OC4 package in repo is out of scope for this research pack.

## D2 — Theme strategy: Events + file theme, empty OCMOD ops

- **Decision:** Keep commercial install path as zip file drop + theme extension `install()` event registration; do not rely on OCMOD search/replace for core theme wiring.
- **Evidence:** Core already provides `view/*/before` theme resolution; existing NORDIC FORM `install.xml` has no operations; `install()` registers `catalog/view/*/before`.
- **Implication:** Stage 3 continues Event-first integration.

## D3 — Independent Twig tree with selective default fallback

- **Decision:** Own markup for chrome, listing, PDP, cart, checkout, account; allow default fallback for payment/captcha/advertise/credit_card Twigs unless branded.
- **Why:** `event/theme` per-route fallback is designed for this; forking all 201 Twigs is unnecessary for gateways.
- **Implication:** Blog Twigs should be owned (ocStore differentiator) — currently missing in package.

## D4 — Preserve OpenCart JS/field contracts

- **Decision:** Custom UI must keep cart/checkout critical `name`/`id`/AJAX routes/JSON keys documented in `DATA_CONTRACTS.md`.
- **Why:** Core JS and payment extensions depend on them; restyling ≠ rewriting protocols.
- **Implication:** Visual redesign of checkout accordion is allowed only with paired JS updates.

## D5 — Research artifacts live in Project store; mirrored to git for PR

- **Decision:** Canonical lasting docs under Project store; commit the same research set + `references/` prototypes into `Serhonys/nordic-form-opencart` for reviewability.
- **Why:** Assignment requires both store paths and repo commit/PR.

## D6 — Unified accent palette (resolve AERO red vs header blue)

- **Decision:** One shared brand accent setting (`nf_accent_color` / `nf_ui_accent`) for header CTAs and PDP primary actions. Allowed values: **ink** `#111111` (default), **forest** `#16A34A`, **crimson** `#DC2626`, **azure** `#2563EB`.
- **Why:** AERO offered black/green/red; Header Architect offered black/green/blue. Splitting `nf_pdp_accent` vs `nf_header_accent` would fragment the brand. A four-swatch registry preserves both prototype options without dual settings.
- **Implication:** Semantic colors stay fixed — crimson for sale/wishlist/destructive, forest for stock/success/confirmation — even when brand accent is azure or ink. CSS: `data-nf-accent` + `--nf-accent` / `--nf-accent-hover` in `design-system/css/tokens.css`.

## D7 — Design system ships before full HTML store

- **Decision:** Stage 3 delivers tokens + component library + docs under `design-system/`; Stage 4 builds the HTML storefront on those tokens. Do not collapse prototype aesthetics into Bootstrap-like card kits.
- **Why:** Assignment separates design system from full store HTML; prototypes encode Japandi hairline planes, not generic card chrome.

## D8 — Product card via event pre-render (ArrayLoader)

- **Decision:** Do not rely on Twig `{% include %}` for `product/nf_card.twig` on ocStore 3.0.4.1. Pre-render cards in `extension/theme/nordic_form/event` with `$this->load->view('product/nf_card', …)` and expose `product.nf_card`.
- **Why:** Core `Template\Twig` uses `ArrayLoader` with a single template string — sibling includes fail at runtime.
- **Implication:** `nf_card.twig` remains the single source of card markup; listing Twigs only output `{{ product.nf_card }}`.

## D9 — Visual baseline lock during Twig integration

- **Decision:** Stage 6 visual baseline stays locked. Stages 7–9 translate prototype/HTML into Twig without changing visual architecture. Any intentional visual change requires a new DECISIONS entry first.
- **Why:** Assignment requires locking baseline before OpenCart integration.
