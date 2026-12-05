# NORDIC FORM — install / update / uninstall (ocStore 3.0.4.1)

**Engine:** ocStore 3.0.4.1 only.  
**Package:** `dist/nordic_form.ocmod.zip` (or copy `upload/` over the shop tree).  
**Visual baseline:** Stage 6 LOCKED — do not change visual architecture without `DECISIONS.md`.

## Install (new)

1. Backup DB + files.
2. Admin → Extensions → Installer → upload `nordic_form.ocmod.zip`  
   **or** extract/copy `upload/` into the ocStore root (merge).
3. Extensions → Modifications → Refresh (even though `install.xml` has no OCMOD ops).
4. Extensions → Themes → **NORDIC FORM** → Install  
   - Registers catalog event `nordic_form`  
   - Creates `*_nordic_oneclick` / `*_nordic_callback` tables if missing  
   - **Does not** wipe products, orders, or existing settings groups other than its own defaults on first configure
5. Edit theme: set image sizes (required) → Save (writes flat keys + draft/config JSON).
6. Optional: open **Theme Architects** on the same page → Save draft / Publish.
7. System → Settings → your store → Theme tab → Theme = `nordic_form` → Save.
8. Clear theme/Twig cache (`system/storage/cache/`).

## Update

1. Backup.
2. Upload new zip / rsync `upload/` over existing files (overwrite theme files only).
3. Modifications → Refresh.
4. Open theme settings → Save once (re-syncs JSON documents from flat keys if needed).
5. Clear caches.
6. Existing `theme_nordic_form_*` settings and Architects JSON are **preserved** (editSetting replaces the theme group only when you save).

## Uninstall

1. Switch store Theme back to `default` (or another theme) first.
2. Extensions → Themes → NORDIC FORM → Uninstall  
   - Removes event `nordic_form` only  
   - **Does not** drop `nordic_oneclick` / `nordic_callback` tables or delete historical requests (non-destructive)
3. Optionally delete theme files under `catalog/view/theme/nordic_form/` and related controllers/languages.
4. Optionally delete `oc_setting` rows where `code = 'theme_nordic_form'` — only if you intentionally want a clean slate.

## Notes

- OCMOD operations: **none** (Events + file drop). Prefer keeping it that way.
- Payment / captcha Twigs fall back to `default` unless branded later.
- Languages shipped for theme chrome + admin: `en-gb`, `uk-ua`, `ru-ru`, `pl-pl`.
