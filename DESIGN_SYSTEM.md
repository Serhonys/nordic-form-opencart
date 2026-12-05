# NORDIC FORM — Design System (Stage 3)

**Scope:** CSS tokens + reusable component library + interactive docs.  
**Not in this stage:** full HTML storefront (Stage 4), Twig production wiring, admin settings UI.

**Sources (read-only):**

- `references/nordic_form_aero_04.html`
- `references/nordic_form_opencart_header_architect_split_screen.html`
- Project store audits / `FEATURE_MATRIX.md` / `SETTINGS_REGISTRY.md`
- Decision **D6** (accent conflict resolved)

---

## Aesthetic principles

1. **Japandi / architectural studio** — canvas `#FAFAFA`, ink `#111111`, hairline `#E5E5E5`, restrained shadow.
2. **Brand first** — Plus Jakarta Sans wordmark with wide tracking; Inter for UI; JetBrains Mono for SKU/price meta.
3. **Planes, not Bootstrap cards** — listing products are media + type; borders follow `air | hairline | contrast`; no multi-layer card kits.
4. **One accent drives CTAs** — header catalog button and PDP ATC share `nf_accent_color` (see D6).
5. **Motion with restraint** — expo easing, reveal-on-scroll, drawer/modal; honor `prefers-reduced-motion`.

---

## Repo layout

```
design-system/
  css/
    tokens.css       # :root variables, accent/radius/border/menu-gap data attrs
    base.css         # reset, type, layout, planes, reveal
    components.css   # full component library
    nordic-form.css  # @import bundle
  js/
    nordic-form.js   # tabs, accordion, toggles, overlays, toast, gallery, qty…
  docs/
    index.html       # interactive documentation
DESIGN_SYSTEM.md     # this file
```

Theme production CSS may later compile/copy tokens into  
`packages/opencart3/upload/catalog/view/theme/nordic_form/stylesheet/` — out of Stage 3 scope.

---

## Open docs locally

Serve the `design-system/` folder (so `/css` and `/docs` resolve):

```bash
cd design-system
python3 -m http.server 8765 --bind 127.0.0.1
```

Then open [http://127.0.0.1:8765/docs/](http://127.0.0.1:8765/docs/).

Or open `design-system/docs/index.html` as a `file://` URL (relative `../css` / `../js` paths work).

---

## Tokens (summary)

| Group | Key examples | Notes |
|---|---|---|
| Color | `--nf-canvas`, `--nf-ink`, `--nf-hairline`, `--nf-accent*` | Brand accent via `data-nf-accent` |
| Semantic | `--nf-success`, `--nf-danger` | Fixed; not swapped by brand accent |
| Type | `--nf-font-sans/display/mono`, `--nf-text-*` | Prototype font stack |
| Space | `--nf-space-*`, `--nf-gap` | 4px base; menu gap 12/16/20 |
| Radius | `--nf-radius` (+ sm/lg) | Settings `0 \| 8 \| 14` |
| Border | `--nf-border-color/width` | `air \| hairline \| contrast` |
| Shadow | `--nf-shadow`, `--nf-shadow-drawer` | Soft single-layer |
| Breakpoints | sm 640 · md 768 · lg 1024 · xl 1280 · 2xl 1440 | Plus preview 390/768/1360 |
| Motion | `--nf-ease-out-expo`, durations | Reduced-motion overrides in `base.css` |

### Accent palette (D6)

| Token key | Hex | Role |
|---|---|---|
| `ink` (default) | `#111111` | Brand default CTA |
| `forest` | `#16A34A` | Optional brand + semantic success |
| `crimson` | `#DC2626` | Optional brand + semantic sale/danger |
| `azure` | `#2563EB` | Optional brand (from Header Architect) |

Setting: single `nf_accent_color` for header **and** PDP. Semantic badges (sale, stock pulse, toast success) keep fixed crimson/forest regardless of brand accent.

---

## Components

| Component | Classes / pattern |
|---|---|
| Buttons | `.nf-btn`, `--accent/ghost/quiet/danger/success`, sizes, `.nf-icon-btn`, `.nf-chip`, `.nf-pill` |
| Inputs | `.nf-input`, `.nf-textarea`, `.nf-select`, `.nf-search`, `.nf-field`, `.nf-form` |
| Checkbox / radio | `.nf-check`, `.nf-radio` |
| Toggle | `.nf-toggle[role=switch]` |
| Range | `.nf-range` |
| Qty | `.nf-qty` |
| Tabs | `.nf-tabs` + `data-nf-tabs` |
| Accordion | `.nf-accordion` + `data-nf-accordion` |
| Tooltip | `.nf-tooltip` |
| Dropdown | `.nf-dropdown` + `data-nf-dropdown` |
| Modal / drawer | `.nf-modal`, `.nf-drawer`, `.nf-overlay` |
| Toast | `.nf-toast` / `NordicForm.toast()` |
| Badges / stock | `.nf-badge`, `.nf-stock` |
| Skeleton | `.nf-skeleton` |
| Alert | `.nf-alert` |
| Pagination | `.nf-pagination` |
| Breadcrumbs | `.nf-breadcrumbs` |
| Price | `.nf-price`, `.nf-installment` |
| Option pickers | `.nf-swatch`, `.nf-option`, `.nf-extra` |
| Filters | `.nf-filters`, `.nf-filter-bar` |
| Product card | `.nf-product` (plane, not card kit) |
| Gallery | `.nf-gallery` grid/slider + lightbox |

All components are **category-agnostic** (no furniture-only copy locked into CSS).

---

## Settings binding

Tokens map to registry keys:

| Setting | CSS hook |
|---|---|
| `nf_ui_accent` / `nf_accent_color` | `data-nf-accent` / `--nf-accent` |
| `nf_ui_radius` | `data-nf-radius` |
| `nf_ui_border_style` | `data-nf-border` |
| `nf_menu_row_gap` | `data-nf-menu-gap` / `--nf-gap` |
| `nf_card_density` | `data-nf-density` |
| `nf_gallery_mode` | gallery layout modifiers (Stage 4 Twig) |
| `nf_cart_style` | dropdown / drawer / modal chrome |

---

## JS API (`NordicForm`)

```js
NordicForm.setAccent('ink'|'forest'|'crimson'|'azure'|hex)
NordicForm.setRadius(0|8|14)
NordicForm.setBorderStyle('air'|'hairline'|'contrast')
NordicForm.toast(message, { variant, duration })
NordicForm.open(el) / NordicForm.close(el)
NordicForm.init() // auto on DOMContentLoaded
```

---

## Out of scope (do not expect here)

- Full multi-page HTML store demo
- OpenCart Twig binding / cart AJAX contracts
- Architect studio admin UI
- Tailwind CDN (explicitly rejected for production)
