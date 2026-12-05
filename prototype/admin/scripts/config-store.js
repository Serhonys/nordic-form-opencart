/**
 * Draft / published theme config store
 * Prototype: localStorage ONLY — labeled as non-server.
 */
(function (global) {
  "use strict";

  const KEYS = {
    draft: "nf_theme_config_draft_v1",
    published: "nf_theme_config_published_v1",
    legacyFlat: "nf_proto_header_settings_v1",
  };

  function read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }
  function write(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  const NFConfigStore = {
    KEYS,
    storageLabel: "Prototype only — localStorage. Server save not available until Stage 7–9.",

    loadDraft() {
      const saved = read(KEYS.draft, null);
      if (saved && saved.schemaVersion === 1) return saved;
      const legacy = read(KEYS.legacyFlat, null);
      if (legacy) return NFConfigSchema.fromFlat(legacy);
      return NFConfigSchema.createDocument();
    },

    loadPublished() {
      const saved = read(KEYS.published, null);
      if (saved && saved.schemaVersion === 1) return saved;
      return null;
    },

    saveDraft(doc) {
      const next = NFConfigSchema.clone(doc);
      next.status = "draft";
      next.updatedAt = new Date().toISOString();
      write(KEYS.draft, next);
      global.dispatchEvent(new CustomEvent("nf:config-draft", { detail: next }));
      return next;
    },

    /** Publish draft → published + sync legacy flat for Stage 4 pages */
    publish(doc) {
      const next = NFConfigSchema.clone(doc);
      next.status = "published";
      next.updatedAt = new Date().toISOString();
      write(KEYS.published, next);
      write(KEYS.draft, next);
      const flat = NFConfigSchema.flatten(next);
      write(KEYS.legacyFlat, flat);
      // live-update if storefront scripts present in same window
      if (global.NFStore) {
        Object.assign(NFStore.settings, flat);
        NFStore.applyThemeTokens();
        global.dispatchEvent(new CustomEvent("nf:settings"));
      }
      global.dispatchEvent(new CustomEvent("nf:config-published", { detail: next }));
      return next;
    },

    resetSection(doc, sectionId) {
      const next = NFConfigSchema.clone(doc);
      next[sectionId] = NFConfigSchema.clone(NFConfigSchema.DEFAULT_DOCUMENT[sectionId]);
      next.updatedAt = new Date().toISOString();
      next.status = "draft";
      return next;
    },

    resetAll() {
      return NFConfigSchema.createDocument();
    },

    exportJSON(doc) {
      return JSON.stringify(doc, null, 2);
    },

    importJSON(text) {
      const parsed = JSON.parse(text);
      if (!parsed || parsed.schemaVersion !== 1) throw new Error("Invalid schemaVersion");
      ["global", "header", "product", "catalog", "footer", "checkout"].forEach((s) => {
        if (!parsed[s] || typeof parsed[s] !== "object") throw new Error("Missing section: " + s);
      });
      parsed.status = "draft";
      parsed.updatedAt = new Date().toISOString();
      return parsed;
    },

    isDirty(draft, baseline) {
      return JSON.stringify(draft) !== JSON.stringify(baseline);
    },
  };

  global.NFConfigStore = NFConfigStore;
})(typeof window !== "undefined" ? window : globalThis);
