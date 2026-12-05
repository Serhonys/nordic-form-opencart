# Theme Architects (Stage 5)

Unified admin-style settings studio for NORDIC FORM. Live preview uses **real** `prototype/pages/*` (not simplified clones).

## Open locally

From the **repository root**:

```bash
cd /path/to/nordic-form-opencart
python3 -m http.server 8765 --bind 127.0.0.1
```

Open: [http://127.0.0.1:8765/prototype/admin/](http://127.0.0.1:8765/prototype/admin/)

## Sections

1. Global design  
2. Header Architect  
3. Product Architect  
4. Catalog Architect  
5. Footer Architect  
6. Checkout Architect (UI only)

## Draft / publish

- **Save draft** / live edits → `localStorage` key `nf_theme_config_draft_v1`  
- **Publish** → `nf_theme_config_published_v1` + flat mirror for storefront  
- Banner states this is **prototype localStorage only** — server save is Stage 7–9  

Contracts: `/contracts/theme-settings-persistence.md`, `/contracts/theme-config.schema.json`
