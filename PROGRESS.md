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

#### Latest — Checkout TR-05 + Architects (~22:25 Europe/Warsaw)

- **TR-05:** checkout step cards / numbered heads / guest+method `nf-radio` closer to Stage 6 HTML; kept `#accordion` / `.panel-body` / `collapse-*`; CSS scoped under `.nf-checkout` (no PR #8 home/category fight).
- Admin studio `#nf-architects-studio`: settings + real storefront iframe; desktop/tablet/mobile; unsaved; server draft/publish + `?nf_preview=` token.
- Admin-scoped Architects CSS/JS; checkout-only storefront CSS for this pass.

#### Still blocks 1.0.0

1. Stage 6 visual gate (home/category/cart; checkout closer but not claimed PASS)  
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
