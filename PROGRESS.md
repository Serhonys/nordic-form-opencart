# PROGRESS

## 2026-12-05 (Europe/Warsaw)

### Done — Stage 1–6

Research, design system, HTML store, Stage 5 contracts, Stage 6 visual baseline **LOCKED**.

### Done — Stages 7–9 (PR #7, PRE-RELEASE)

| Deliverable | Path |
|---|---|
| Theme | `theme/ocstore-3.0.4.1/` |
| Zip | `dist/nordic_form.ocmod.zip` |
| Install notes | `theme/ocstore-3.0.4.1/INSTALL.md` |
| Test report | `docs/TEST_REPORT.md` + store docs |
| Language QA | `docs/LANGUAGE_QA.md` |
| PR | https://github.com/Serhonys/nordic-form-opencart/pull/7 |

#### Latest — Theme Architects split-screen (~22:15 Europe/Warsaw)

- Admin studio `#nf-architects-studio`: settings panel + **real storefront iframe** preview.
- Viewport toggles: desktop / tablet / mobile; page select (home, category, PDP, cart, checkout, specials, account).
- Unsaved indicator vs published baseline; Δ section count.
- Server draft/publish (not localStorage); debounced soft-save refreshes iframe.
- Catalog draft preview via `theme_nordic_form_preview_token` + `?nf_preview=` (published storefront unchanged without token).
- Admin-scoped CSS/JS only — no shared storefront CSS fight with visual-regression sibling.
- `nordic_form` catalog event required for pack/preview (re-registered on test shop).

#### Still blocks 1.0.0

1. Stage 6 Twig↔HTML screenshot regression (sibling may own)  
2. Architects full Stage 5 control-surface parity (remaining)  
3. Marketplace Installer UI E2E  
4. Full pl/ru core language packs for locale switch  
5. Payment/order/mail production QA  

**Do not claim 1.0.0.**

### Shipped PRs

- #1–#6 prior stages  
- #7 Stages 7–9 PRE-RELEASE  

### Next

Coordinate visual regression via store docs; finish remaining Architects control chrome + Installer UI session; vendor or document core language packs.
