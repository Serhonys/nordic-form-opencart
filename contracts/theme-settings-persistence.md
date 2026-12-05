# Theme settings persistence contract (NORDIC FORM)

**Stage:** 7–9 (server persistence begun)  
**Status:** Shipped theme persists via `oc_setting` (`theme_nordic_form_config` / `_draft`). Prototype Architects UI may still demo localStorage; **production authority is DB**.

---

## 1. Intent

One unified theme config drives Global Design, Header, Product, Catalog, Footer, and Checkout Architects. Storefront and admin preview share the same schema. Future ocStore admin persists via `setting` table — not per-widget disconnected rows without a document.

## 2. Document shape

Canonical JSON document (see `theme-config.schema.json`):

```json
{
  "schemaVersion": 1,
  "storeId": 0,
  "languageId": 1,
  "status": "draft",
  "updatedAt": "ISO-8601",
  "global": { },
  "header": { },
  "product": { },
  "catalog": { },
  "footer": { },
  "checkout": { }
}
```

- **`storeId`:** ocStore `store_id` (0 = default store). Multi-store = one published document per store (or overlay rows keyed by store).
- **`languageId`:** language-scoped strings (`brandName`, `tagline`, `promoText`, footer columns, USP copy). Non-copy keys are language-agnostic.
- **`status`:** `draft` | `published`. Draft never affects live storefront until publish.

## 3. Proposed ocStore storage (Stage 7–9)

| Code / key | Type | Content |
|---|---|---|
| `theme_nordic_form` | `editSetting` group | Module/theme enable flags |
| `theme_nordic_form_config` | JSON text (or serialized) | **Published** full document for `store_id` |
| `theme_nordic_form_draft` | JSON text | **Draft** document for merchant session / admin |
| Optional flat mirrors | `theme_nordic_form_<flat_key>` | Only if OCMOD/legacy readers need them |

**Do not** use catalog `localStorage` as production source of truth.

### Suggested controller API (future)

```
GET  index.php?route=extension/theme/nordic_form/config&store_id=&language_id=
POST index.php?route=extension/theme/nordic_form/saveDraft   body: document
POST index.php?route=extension/theme/nordic_form/publish     body: document | { from: "draft" }
POST index.php?route=extension/theme/nordic_form/resetSection  body: { section, store_id, language_id }
POST index.php?route=extension/theme/nordic_form/import      body: document
GET  index.php?route=extension/theme/nordic_form/export
```

User token / admin session + CSRF required. Catalog never POSTs config.

### Publish semantics

1. Validate against schema.
2. Write draft → `theme_nordic_form_draft`.
3. On publish: copy draft → `theme_nordic_form_config`, bump `updatedAt`, clear unsaved.
4. Catalog theme event / Twig reads **published** only; inject CSS variables + JS boot config.

## 4. Prototype Stage 5 storage (labeled)

| Key | Purpose |
|---|---|
| `nf_theme_config_draft_v1` | Draft document (Architects UI) |
| `nf_theme_config_published_v1` | Published document applied to prototype storefront |
| `nf_proto_header_settings_v1` | Legacy flat mirror for Stage 4 pages (synced on publish) |

UI must show: **“Prototype only — localStorage. Server save not available until Stage 7–9.”**

## 5. Multi-language / multi-store keys

Language-scoped (copy):  
`global.brandName`, `global.tagline`, `header.promoText`, `header.phone`, `header.hours`, `header.citiesCsv`, `footer.columns[]`, `footer.subscribeLabel`, `catalog.emptyTitle`, `checkout.labels.*`

Store-scoped (all keys): entire document per `storeId`.

Preview in admin may pass `?nf_preview=1` + draft postMessage; production ignores draft.

## 6. Non-goals

- Inventing alternate cart, tax, or order engines in Checkout Architect.
- Client-authoritative prices.
- Shipping Architect studio UI to catalog shoppers (admin only).

## 7. Mapping to SETTINGS_REGISTRY

Flat `nf_*` keys from Stage 2 registry nest under sections in the schema (`header.coreScheme` ↔ `nf_core_scheme`, `product.galleryMode` ↔ `nf_gallery_mode`, etc.). Accent remains single `global.accentColor` / `nf_accent_color` (D6).
