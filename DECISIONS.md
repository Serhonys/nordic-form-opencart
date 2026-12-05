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
