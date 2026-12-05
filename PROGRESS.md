# PROGRESS

## 2026-12-05 (Europe/Warsaw)

### Done — Stage 1–3

- ocStore 3.0.4.1 research; prototype audits; design system tokens/components/docs.
- Accent **D6** unified palette.

### Done — Stage 4 HTML store

Independent multi-page store under `prototype/` (no Twig, no server settings persistence).

### Done — Stage 5 contracts (imported)

Theme Architects prototype admin + `contracts/theme-settings-persistence.md` + schema. Server persistence implemented in Stages 7–9.

### Done — Stage 6 visual baseline

Playwright audit 1920→320; critical fixes; **Visual baseline LOCKED**.

### Done — Stages 7–9 (this branch) — ~22:10 Europe/Warsaw

Independent Twig theme package for **ocStore 3.0.4.1 only**, from locked HTML baseline.

| Deliverable | Path |
|---|---|
| Canonical theme package | `theme/ocstore-3.0.4.1/` |
| Mirror | `packages/opencart3/` |
| Integration plan | `docs/INTEGRATION_PLAN_STAGES7-9.md` + Project store `docs/` |
| Architecture / decisions | `ARCHITECTURE.md`, `DECISIONS.md` (D8, D9) |
| Languages | `en-gb`, `uk-ua`, `ru-ru`, `pl-pl` theme chrome files |

**Local ocStore install (not in git):** `/home/ubuntu/ocstore-3041` from tag `v3.0.4.1`, MariaDB, `php -S 127.0.0.1:8080`.

#### Verified on real engine

- Theme active (`config_theme=nordic_form`); event `nordic_form` registered.
- Home / category / search / PDP (AERO) / cart render NORDIC FORM Twigs (`nf-*`).
- `POST checkout/cart/add` returns success JSON with server total; cart page shows lines.
- Currency + language forms present; account links to OC routes.
- Product cards Stage 6 markup via event pre-render (`product.nf_card`).
- Admin save writes `theme_nordic_form_config` + `_draft` JSON; AJAX `saveDraft` / `publish` routes added.

#### Remains

- Full checkout accordion visual parity with prototype.
- Blog Twigs (still default fallback).
- Wire every prototype Architect control to admin UI (flat keys + JSON exist; full Architects admin Twig still partial).
- pl-pl / ru-ru full catalog language packs (theme chrome files present; core UI may still be uk/en).
- Screenshot regression of Twig vs Stage 6 HTML.
- Package as `nordic_form.ocmod.zip` for marketplace install path.

### Shipped PRs

- Stage 1: https://github.com/Serhonys/nordic-form-opencart/pull/1
- Stage 3: https://github.com/Serhonys/nordic-form-opencart/pull/2
- Stage 4: https://github.com/Serhonys/nordic-form-opencart/pull/3
- Stage 5: https://github.com/Serhonys/nordic-form-opencart/pull/5
- Stage 6: https://github.com/Serhonys/nordic-form-opencart/pull/6
- Stages 7–9: https://github.com/Serhonys/nordic-form-opencart/pull/7 (`cursor/ocstore-theme-stages7-9-38b7` → Stage 6)

### Next

- Checkout + blog Twig coverage; zip packaging; visual parity checklist vs Stage 6 shots.
