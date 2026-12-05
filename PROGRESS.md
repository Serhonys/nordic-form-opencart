# PROGRESS

## 2026-12-05 (Europe/Warsaw)

### Done — Stage 1–3

- ocStore 3.0.4.1 research; prototype audits; design system tokens/components/docs.
- Accent **D6** unified palette.

### Done — Stage 4 HTML store (~22:45 Europe/Warsaw)

Independent multi-page store under `prototype/` (no Twig, no server settings persistence).

| Area | Path |
|---|---|
| Store root | `/agent/repos/nordic-form-opencart/prototype/` |
| Pages (53) | `/agent/repos/nordic-form-opencart/prototype/pages/` |
| Inventory | `/agent/repos/nordic-form-opencart/prototype/PAGE_INVENTORY.md` |
| Mock data | `/agent/repos/nordic-form-opencart/prototype/mock-data/catalog.js` |
| Chrome / PDP / catalog JS | `/agent/repos/nordic-form-opencart/prototype/scripts/` |
| Store CSS | `/agent/repos/nordic-form-opencart/prototype/styles/store.css` |
| README | `/agent/repos/nordic-form-opencart/prototype/README.md` |

Reuses `/agent/repos/nordic-form-opencart/design-system/` (no token duplication).

**Serve locally (repo root):**

```bash
cd /agent/repos/nordic-form-opencart
python3 -m http.server 8765 --bind 127.0.0.1
# http://127.0.0.1:8765/prototype/pages/home.html
```

### Shipped

- Stage 1: https://github.com/Serhonys/nordic-form-opencart/pull/1
- Stage 3: https://github.com/Serhonys/nordic-form-opencart/pull/2 (`cursor/design-system-stage3-5f07`)
- Stage 4: https://github.com/Serhonys/nordic-form-opencart/pull/3 (`cursor/html-store-stage4-5f07`, stacked on #2)

### Next

- Stage 5: Twig theme + `oc_setting` persistence on ocStore 3.0.4.1.
