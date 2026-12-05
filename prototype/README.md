# NORDIC FORM — Stage 4 HTML store

Independent multi-page interactive storefront. Reuses `../design-system/` tokens and components. No OpenCart Twig; architect settings are client-side (`localStorage`) until Stage 5.

## Serve locally

From the **repository root** (so `/design-system` and `/prototype` both resolve):

```bash
cd /path/to/nordic-form-opencart
python3 -m http.server 8765 --bind 127.0.0.1
```

Open:

- Store home: http://127.0.0.1:8765/prototype/pages/home.html
- Or: http://127.0.0.1:8765/prototype/
- Design system docs: http://127.0.0.1:8765/design-system/docs/

## Structure

```
prototype/
  index.html          # redirect → pages/home.html
  pages/              # storefront routes
  components/         # reserved for HTML partials (chrome is JS-rendered)
  mock-data/catalog.js
  scripts/            # store, chrome, cards, pdp, catalog-page
  styles/store.css    # layouts only — no token duplication
  assets/images/      # optional; products use local SVG data-URIs
```

## Key flows

- Header Architect modes via `pages/architect.html` (schemes, mega 01–08, cart/account chrome, PDP toggles)
- Catalog filters / sort / limit / grid·list / pagination
- PDP `product.html?id=aero-04` — options, gallery modes, demo price note, cart drawer
- Cart → checkout accordion → success / failure
- Account suite, wishlist, compare, blog, info, 404, maintenance

Demo prices are **UI-only**; production must use server tax/currency authority.
