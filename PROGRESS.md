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

#### Latest continuation (~22:20 Europe/Warsaw)

- Checkout visual composition: `nf-checkout-steps` / `nf-checkout-step` markup + scoped `.nf-checkout` CSS; **kept** `#accordion`, `.panel-body`, `collapse-*` for OC JS.
- Architects admin: expanded FIELD_MAP toward `SETTINGS_REGISTRY` (mega 01–08, socials JSON, product/gallery toggles, checkout labels, header chrome).
- Installer E2E (file-path equivalent) + uninstall dry-run recorded in TEST_REPORT; Marketplace UI upload still not browser-tested.
- pl-pl: theme+admin chrome key parity OK; **no full core pl pack** on test shop.

#### Still blocks 1.0.0

1. Stage 6 Twig↔HTML screenshot regression (sibling may own)  
2. Architects split-screen full studio parity  
3. Marketplace Installer UI E2E  
4. Full pl/ru core language packs for locale switch  
5. Payment/order/mail production QA  

**Do not claim 1.0.0.**

### Shipped PRs

- #1–#6 prior stages  
- #7 Stages 7–9 PRE-RELEASE  

### Next

Coordinate visual regression via store docs; finish Architects preview + Installer UI session; vendor or document core language packs.
