# MVC-L and request lifecycle — ocStore 3.0.4.1

## Entry

`upload/index.php` defines version constants, loads `config.php`, then `system/startup.php`, then `start('catalog')`.

`start()` requires `system/framework.php`, which builds the Registry and dispatches the Router.

## Layers

| Layer | Location | Role |
|---|---|---|
| **Controller** | `catalog/controller/**` | Route handlers; assemble `$data`; call models/libraries; `$this->load->view()` |
| **Model** | `catalog/model/**` | DB queries; returned as Proxy on Registry (`model_*`) |
| **View** | `catalog/view/theme/<dir>/template/**/*.twig` | Twig templates; no business logic |
| **Language** | `catalog/language/<code>/**` | Phrase arrays merged into view `$data` via Events |
| **Library** | `system/library/**` | Cart, Tax, Currency, Url, SeoPro, Cache, Session, Image, … |
| **Config** | `system/config/*.php` + DB `setting` | Engine + store settings |

The “L” in MVC-L is **Language**: phrases are first-class. Controllers call `$this->load->language(...)`; `event/language` (view `*/before`, priority 998) injects all loaded language keys into `$args` unless already set (`catalog/controller/event/language.php`).

## Registry

`system/engine/registry.php` — service locator. Controllers extend `Controller` and proxy `$this->config`, `$this->load`, `$this->db`, `$this->cart`, etc. via magic `__get` to Registry.

## Action / route resolution

`system/engine/action.php`:

1. Split route by `/`.
2. Walk parts until `DIR_APPLICATION/controller/<parts>.php` exists.
3. Remaining last segment becomes method (default `index`).
4. Class name: `Controller` + alnum of route path (e.g. `product/product` → `ControllerProductProduct`).

## Loader (MVC glue)

`system/engine/loader.php` (evidence regions):

- `controller($route, $data)` — fires `controller/{route}/before|after`, runs Action.
- `model($route)` — includes model, wraps methods in Proxy callbacks that fire `model/.../before|after`.
- `view($route, $data)` — fires `view/{route}/before` (theme + language), renders Twig via `Template`, then `view/.../after`.
- `language($route)` — fires language events; loads phrase file.

**Theme integration key:** view before-event can mutate `$route`, `$data`, and `$code` (inline Twig override from Design → Theme editor).

## Router dispatch

`system/engine/router.php` + `catalog/controller/startup/router.php`:

1. Pre-actions from `system/config/catalog.php` (`action_pre_action`).
2. Main action from `$_GET['route']` or `action_default` = `common/home`.
3. Errors → `error/not_found`.

### Catalog pre-actions (order)

From `system/config/catalog.php`:

1. `startup/session`
2. `startup/startup` — store detect, settings, language, currency, tax, cart
3. `startup/error`
4. `startup/event` — register DB events
5. `startup/maintenance`
6. `startup/seo_url` — SEO decode + SeoPro

### Built-in action events (catalog config)

```
controller/*/before → event/language/before
controller/*/after  → event/language/after
view/*/before       → 500: event/theme ; 998: event/language
language/*/after    → event/translation
```

## Modification override

`modification($filename)` in `system/startup.php` remaps includes under `DIR_MODIFICATION/{catalog|admin|system}/…` when OCMOD has written patched copies. Controllers/models/libraries loaded through `include_once(modification(...))` or Action/Loader paths respect this.

## What a theme must not replace

Controllers and models are **core**. A commercial theme ships Twig + assets + optional extension controllers/events. Prefer Events over OCMOD for theme wiring (existing NORDIC FORM install already registers `catalog/view/*/before` → `extension/theme/nordic_form/event`).
