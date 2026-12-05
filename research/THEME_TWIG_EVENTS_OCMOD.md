# Theme selection, Twig, Events, OCMOD — ocStore 3.0.4.1

## Theme selection + default fallback

Evidence: `upload/catalog/controller/event/theme.php` (wired at `view/*/before` priority **500**).

Algorithm:

1. Require `theme_{config_theme}_status` or exit with error.
2. Resolve theme **directory**:
   - If `config_theme == 'default'` → use `theme_default_directory` setting.
   - Else → directory name = `config_theme` (e.g. `nordic_form`).
3. Per-template fallback:
   - If custom dir ≠ `default` **and** file exists at `DIR_TEMPLATE/{dir}/template/{route}.twig` → set `template_directory` to `{dir}/template/`.
   - Else if `default/template/{route}.twig` exists → fall back to `default/template/`.
4. Optional DB override: `model_design_theme->getTheme($route, $directory)` may set `$code` (inline Twig) used instead of file contents.

`Loader::view` then renders:

```php
$template->render($config->get('template_directory') . $route, $code);
```

Twig adaptor (`system/library/template/twig.php`):

- File path: `DIR_TEMPLATE . $filename . '.twig'` unless `$code` provided.
- Environment: `autoescape => false`, cache under `DIR_CACHE . 'template/'`, Twig 3.x `ArrayLoader`.
- **Implication:** missing template in custom theme silently uses default markup for that route — commercial theme must supply every customer-facing Twig it cares about, or accept default HTML/CSS/JS.

Admin theme extension (`admin/controller/extension/theme/default.php`) stores image sizes / product limit under keys `theme_default_*`. Custom themes mirror this with `theme_{code}_*` (NORDIC FORM uses `theme_nordic_form_*`).

Store setting `config_theme` is chosen under System → Settings → Theme tab (per store).

## Sass startup

`catalog/controller/startup/sass.php` compiles `view/theme/{config_theme}/stylesheet/*.scss` when present. Optional for modern CSS pipelines; not required if theme ships plain CSS.

## Events system

`system/engine/event.php`:

- `register($trigger, Action $action, $priority)`
- `trigger($event, $args)` — first non-null non-Exception return wins; triggers support `*` / `?` wildcards.

DB events loaded in `startup/event` via `model_setting_event->getEvents()`, stripping the `catalog/` or `admin/` prefix from trigger before register.

**Theme-friendly triggers:**

| Trigger | Use |
|---|---|
| `view/*/before` | Inject globals, swap template route, inject HTML fragments into `$data` |
| `view/{route}/before` | Page-specific enrichment |
| `view/*/after` | Post-process HTML |
| `controller/*/before|after` | Gate or wrap controllers |
| `model/*/before|after` | Price/catalog hooks |

NORDIC FORM current install event:

- Code: `nordic_form`
- Trigger: `catalog/view/*/before`
- Action: `extension/theme/nordic_form/event`
- Source: `packages/opencart3/.../admin/controller/extension/theme/nordic_form.php` `install()`.

## OCMOD

Admin: `marketplace/modification` (+ ocStore backup/edit/xml tooling).

Refresh pipeline (same family as OC3):

1. Collect XML from `system/modification.xml`, `system/*.ocmod.xml`, and DB `modification` rows.
2. Apply search/add/replace operations into `DIR_MODIFICATION`.
3. Runtime `modification()` helper prefers those copies.

NORDIC FORM `install.xml` is intentionally **empty of operations** (metadata only) — theme activates via Events + file drop under `upload/`. Prefer keeping it that way for commercial maintainability; use OCMOD only when Events cannot reach a required hook.

Installer: `marketplace/installer` accepts `*.ocmod.zip` with `upload/` tree + optional `install.xml`.

## Layouts and module positions

Core catalog positions (controllers under `common/`):

| Position | Controller |
|---|---|
| `content_top` | `common/content_top` |
| `content_bottom` | `common/content_bottom` |
| `column_left` | `common/column_left` |
| `column_right` | `common/column_right` |

Layout resolution order (`content_top.php` etc.):

1. Entity-specific layout: category (`path`), manufacturer, product, information.
2. Else `model_design_layout->getLayout($route)`.
3. Else `config_layout_id`.

Then `getLayoutModules($layout_id, $position)` → instantiate `extension/module/{code}` (or `module/{code}` path encoded in DB `code` field as `module_name.module_id`).

**ocStore note:** manufacturer layout IDs exist; blog article model has `getArticleLayoutId`, but stock `common/content_*` controllers analyzed **do not** special-case `article_id` / `blog_category_id` — blog pages rely on route→layout mapping / default layout unless extended. Theme authors should verify layout assignments for blog in admin.

Header also loads partials as controllers (not layout positions): `language`, `currency`, `search`, `cart`, `menu`, optional `blog/menu`.
