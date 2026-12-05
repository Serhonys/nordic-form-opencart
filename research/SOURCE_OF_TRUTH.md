# Source of truth — ocStore 3.0.4.1

## Verified engine

| Field | Value |
|---|---|
| Product | ocStore |
| Version | `3.0.4.1` |
| Build | `VERSION_BUILD = 0001` |
| Lang pack | `UK-EN` |
| Upstream tag | `v3.0.4.1` |
| Official repo | https://github.com/ocStore/ocStore |
| Release | https://github.com/ocStore/ocStore/releases/tag/v3.0.4.1 |
| Analyzed commit | `e4b129eeb008003c229d5568d4224df6c6b81b35` (2025-10-19) |
| Evidence | `upload/index.php` lines 3–6: `VERSION`, `VERSION_CORE`, `VERSION_BUILD`, `VERSION_LANGPACK` |

```php
define('VERSION', '3.0.4.1');
define('VERSION_CORE', 'ocStore');
define('VERSION_BUILD', '0001');
define('VERSION_LANGPACK', 'UK-EN');
```

## Runtime baseline (this release)

- PHP: `>=8.0.0` in `composer.json`; `startup.php` hard-requires PHP 7.3+ (release notes claim 8.0–8.2 support).
- Template engine: Twig adaptor `Template\Twig` (`upload/system/library/template/twig.php`).
- Twig package: `twig/twig` **v3.21.1** (from `composer.lock`).
- Catalog languages shipped: `en-gb`, `uk-ua` (`upload/catalog/language/`).
- Default theme directory: `upload/catalog/view/theme/default/` (201 Twig templates).

## Scope boundary (Stage 1)

Conclusions here are for **ocStore 3.0.4.1 only**. Do not apply OC 2.x (`.tpl`, no Events-as-primary) or OC 4.x (extension namespaces, `.twig` layout changes, different theme install) as if they were identical.

## ocStore deltas vs stock OpenCart 3.0.4.1 (from release notes + code)

Evidence: release notes on tag `v3.0.4.1` and presence in tree:

- **SeoPro**: `upload/system/library/seopro.php` + hooks in `catalog/controller/startup/seo_url.php`.
- **Blog**: `catalog/controller/blog/*`, models, language, default Twig under `blog/`.
- **OG / robots / title / h1 extras** on catalog surfaces (e.g. `common/header.php` exposes `og_url`, `og_image`, `robots`).
- **Manufacturer layouts**: `model/catalog/manufacturer::getManufacturerLayoutId`.
- **Modification editor with backup** in `admin/controller/marketplace/modification.php`.
- Locales `uk-ua` + DB localization.

## Inventory snapshot (catalog)

| Artifact | Count |
|---|---|
| Controllers (`*.php`) | 186 files |
| Public controller methods | 441 |
| Methods that call `$this->load->view(...)` | 203 |
| Models | 131 files |
| Default theme Twigs | 201 |

Machine extract of routes → views → `$data` keys: regenerated during research into `/tmp/oc-research/catalog_routes.json` (not committed; summarized in `PAGE_REGISTRY.md` / `DATA_CONTRACTS.md`).
