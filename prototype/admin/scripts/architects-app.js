/**
 * NORDIC FORM Architects — unified settings UI + real prototype preview
 */
(function () {
  "use strict";

  const state = {
    draft: null,
    baseline: null,
    section: "global",
    viewport: "desktop",
    previewPage: "home.html",
  };

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function setPath(obj, path, value) {
    const parts = path.split(".");
    let cur = obj;
    for (let i = 0; i < parts.length - 1; i++) cur = cur[parts[i]];
    cur[parts[parts.length - 1]] = value;
  }

  function getPath(obj, path) {
    return path.split(".").reduce((a, k) => (a == null ? a : a[k]), obj);
  }

  function markDirtyUI() {
    const dirty = NFConfigStore.isDirty(state.draft, state.baseline);
    const badge = $("#dirtyBadge");
    if (badge) badge.hidden = !dirty;
    const n = NFConfigSchema.countAllDiff(state.draft, NFConfigSchema.DEFAULT_DOCUMENT);
    const diffEl = $("#diffCount");
    if (diffEl) diffEl.textContent = String(n);
    renderTabs();
  }

  function pills(path, options) {
    const cur = getPath(state.draft, path);
    return `<div class="nf-arch-pills" data-path="${esc(path)}">${options
      .map(([val, label, swatch]) => {
        const active = String(cur) === String(val);
        return `<button type="button" class="${active ? "is-active" : ""}" data-val="${esc(val)}">${
          swatch ? `<span class="nf-arch-swatch" style="background:${esc(swatch)}"></span>` : ""
        }${esc(label)}</button>`;
      })
      .join("")}</div>`;
  }

  function toggle(path, label) {
    const on = !!getPath(state.draft, path);
    return `<button type="button" class="nf-arch-toggle" role="switch" aria-checked="${on}" data-toggle-path="${esc(
      path
    )}"><span class="label">${esc(label)}</span><span class="track"><span class="thumb"></span></span></button>`;
  }

  function field(label, control, hint) {
    return `<div class="nf-arch-field"><label>${esc(label)}</label>${control}${
      hint ? `<div class="hint">${esc(hint)}</div>` : ""
    }</div>`;
  }

  function textInput(path, opts) {
    const o = opts || {};
    const v = getPath(state.draft, path);
    return `<input class="nf-input" style="width:100%;height:36px;border:1px solid #e5e5e5;border-radius:10px;padding:0 10px;background:#fafafa;font-size:12px" data-text-path="${esc(
      path
    )}" type="${o.type || "text"}" value="${esc(v)}" ${o.min != null ? `min="${o.min}"` : ""} />`;
  }

  function selectInput(path, options) {
    const cur = getPath(state.draft, path);
    return `<select class="nf-select" style="width:100%" data-select-path="${esc(path)}">${options
      .map(([val, label]) => `<option value="${esc(val)}" ${String(cur) === String(val) ? "selected" : ""}>${esc(label)}</option>`)
      .join("")}</select>`;
  }

  function group(title, html) {
    return `<div class="nf-arch-group"><h3>${esc(title)}</h3>${html}</div>`;
  }

  function renderGlobal() {
    return (
      group(
        "Brand",
        field("Brand name", textInput("global.brandName"), "Language-scoped copy") +
          field("Tagline", textInput("global.tagline")) +
          toggle("global.showTagline", "Show tagline")
      ) +
      group(
        "Color",
        field(
          "Accent (D6 shared)",
          pills("global.accentColor", [
            ["#111111", "Ink", "#111111"],
            ["#16A34A", "Forest", "#16A34A"],
            ["#DC2626", "Crimson", "#DC2626"],
            ["#2563EB", "Azure", "#2563EB"],
          ]),
          "Single accent for header CTA + PDP"
        ) +
          field("Canvas", textInput("global.canvasColor")) +
          field("Ink", textInput("global.inkColor"))
      ) +
      group(
        "Type",
        field("Sans", textInput("global.fontSans")) +
          field("Display", textInput("global.fontDisplay")) +
          field("Mono", textInput("global.fontMono"))
      ) +
      group(
        "Shape & density",
        field("Radius", pills("global.uiRadius", [["0", "0"], ["8", "8"], ["14", "14"]])) +
          field("Border", pills("global.uiBorder", [["air", "Air"], ["hairline", "Hairline"], ["contrast", "Contrast"]])) +
          field("Shadow", pills("global.shadowLevel", [["none", "None"], ["soft", "Soft"], ["lift", "Lift"]])) +
          field("Density", pills("global.density", [["compact", "Compact"], ["expanded", "Expanded"]])) +
          field("Motion", pills("global.motion", [["full", "Full"], ["reduced", "Reduced"]])) +
          field("Icons", pills("global.iconStyle", [["line", "Line"], ["solid", "Solid"]]))
      )
    );
  }

  function renderHeader() {
    const socials = (state.draft.header.socials || [])
      .map(
        (s, i) => `<div class="nf-arch-social">
        <strong class="nf-mono" style="font-size:11px">${esc(s.code)}</strong>
        <input type="text" data-social-url="${i}" value="${esc(s.url)}" />
        <button type="button" class="nf-arch-toggle" style="width:auto;padding:6px 8px;margin:0" role="switch" aria-checked="${s.active}" data-social-active="${i}"><span class="track"><span class="thumb"></span></span></button>
      </div>`
      )
      .join("");

    return (
      group(
        "Core layout",
        field(
          "Scheme",
          pills("header.coreScheme", [
            ["ecommerce", "E-commerce"],
            ["gallery", "Gallery"],
            ["compact-strip", "Compact"],
          ])
        ) +
          field("Shell", pills("header.shellStyle", [["full", "Full"], ["capsule", "Capsule"]])) +
          field(
            "Nav bar",
            pills("header.navBarMode", [
              ["bottom-row", "Bottom"],
              ["inline", "Inline"],
              ["hidden", "Hidden"],
            ])
          ) +
          field("Search", pills("header.searchStyle", [["pill", "Pill"], ["line", "Line"]])) +
          field(
            "Cart",
            pills("header.cartStyle", [
              ["dropdown", "Dropdown"],
              ["drawer", "Drawer"],
              ["modal", "Modal"],
            ])
          ) +
          field(
            "Account",
            pills("header.accountStyle", [
              ["dropdown", "Dropdown"],
              ["drawer", "Drawer"],
              ["modal", "Modal"],
            ])
          )
      ) +
      group(
        "Top bar",
        field("Style", pills("header.topStyle", [["light", "Light"], ["dark", "Dark"], ["hidden", "Hidden"]])) +
          toggle("header.showTopCity", "City") +
          toggle("header.showTopLinks", "Service links") +
          toggle("header.showTopPromo", "Promo") +
          toggle("header.showTopPhone", "Phone") +
          toggle("header.showTopHours", "Hours") +
          toggle("header.showTopSocials", "Socials") +
          toggle("header.showTopLocale", "Currency / language")
      ) +
      group(
        "Chrome toggles",
        toggle("header.showCatalogBtn", "Catalog button") +
          toggle("header.showSearch", "Search") +
          toggle("header.showMainContacts", "Main contacts") +
          toggle("header.showAccount", "Account") +
          toggle("header.showCompare", "Compare") +
          toggle("header.showWishlist", "Wishlist") +
          toggle("header.showCartTotal", "Cart total") +
          toggle("header.showVatToggle", "VAT toggle (demo)") +
          toggle("header.showSaleBadge", "Sale badge")
      ) +
      group(
        "Mega menu",
        field(
          "Variant",
          pills(
            "header.megaMenuVariant",
            ["01", "02", "03", "04", "05", "06", "07", "08"].map((v) => [v, v])
          ),
          "07–08 need taxonomy content in production"
        ) +
          field("Row gap", pills("header.menuRowGap", [["12", "12"], ["16", "16"], ["20", "20"]])) +
          toggle("header.menuShowCounters", "Show counters")
      ) +
      group(
        "Mobile & contacts",
        field(
          "Mobile header",
          pills("header.mobileHeaderStyle", [
            ["compact-56", "Compact 56"],
            ["search-bar-96", "Search 96"],
          ])
        ) +
          toggle("header.showMobileTabBar", "Bottom tab bar") +
          field("Phone", textInput("header.phone")) +
          field("Hours", textInput("header.hours")) +
          field("Cities CSV", textInput("header.citiesCsv")) +
          field("Promo text", textInput("header.promoText")) +
          `<div class="nf-arch-field"><label>Socials</label><div class="nf-arch-socials">${socials}</div></div>`
      )
    );
  }

  function renderProduct() {
    return (
      group(
        "Gallery & density",
        field(
          "Gallery mode",
          pills("product.galleryMode", [
            ["grid", "Grid"],
            ["slider-left", "Slider L"],
            ["slider-bottom", "Slider bottom"],
          ])
        ) +
          field("Card density", pills("product.cardDensity", [["expanded", "Expanded"], ["compact", "Compact"]])) +
          field("Blueprint unit", pills("product.blueprintDefaultUnit", [["cm", "cm"], ["mm", "mm"]]))
      ) +
      group(
        "Blocks",
        toggle("product.showDiscount", "Discount / savings") +
          toggle("product.showUrgency", "Urgency") +
          toggle("product.showShippingBar", "Free-shipping bar") +
          toggle("product.showOneClick", "One-click") +
          toggle("product.showInstallment", "Installment (display)") +
          toggle("product.showBlueprint", "Blueprint") +
          toggle("product.stickyBuy", "Sticky buy card") +
          toggle("product.showMobileBuyBar", "Mobile buy bar")
      ) +
      group(
        "Numbers",
        field("Installment parts", textInput("product.installmentParts", { type: "number", min: 2 })) +
          field("Free shipping threshold", textInput("product.freeShippingThreshold", { type: "number", min: 0 })) +
          field("Related title", textInput("product.relatedTitle"))
      ) +
      `<p class="hint">Demo price UI only — production uses server tax/currency authority.</p>`
    );
  }

  function renderCatalog() {
    return (
      group(
        "Listing defaults",
        field("View", pills("catalog.defaultView", [["grid", "Grid"], ["list", "List"]])) +
          field(
            "Sort",
            selectInput("catalog.defaultSort", [
              ["default", "Default"],
              ["price-asc", "Price ↑"],
              ["price-desc", "Price ↓"],
              ["name", "Name"],
              ["rating", "Rating"],
            ])
          ) +
          field("Limit", pills("catalog.defaultLimit", [["12", "12"], ["24", "24"], ["48", "48"]])) +
          field("Desktop columns", pills("catalog.columnsDesktop", [["3", "3"], ["4", "4"]])) +
          field(
            "Filters position",
            pills("catalog.filtersPosition", [
              ["side", "Side"],
              ["horizontal", "Horizontal"],
              ["drawer", "Drawer"],
            ])
          )
      ) +
      group(
        "Filters & cards",
        toggle("catalog.showFilterStock", "Stock filter") +
          toggle("catalog.showFilterPrice", "Price filter") +
          toggle("catalog.showFilterMaterials", "Material chips") +
          toggle("catalog.showQuickAdd", "Quick add") +
          toggle("catalog.showCompareOnCard", "Compare on card")
      ) +
      group(
        "Empty state",
        field("Title", textInput("catalog.emptyTitle")) + field("Body", textInput("catalog.emptyBody"))
      )
    );
  }

  function renderFooter() {
    return (
      group(
        "Layout",
        field("Columns", pills("footer.columns", [["3", "3"], ["4", "4"]])) +
          toggle("footer.showBrandBlock", "Brand block") +
          toggle("footer.bottomBar", "Bottom bar") +
          toggle("footer.legalLinks", "Legal links") +
          toggle("footer.showSocials", "Socials") +
          toggle("footer.showPaymentIcons", "Payment icons (placeholder)")
      ) +
      group(
        "Subscribe",
        toggle("footer.showSubscribe", "Show subscribe") + field("Label", textInput("footer.subscribeLabel"))
      )
    );
  }

  function renderCheckout() {
    return (
      group(
        "UI only",
        `<p class="hint" style="margin-bottom:10px">Does not invent cart, tax, or order engines — presentation of OC-like steps.</p>` +
          field("Layout", pills("checkout.layout", [["accordion", "Accordion"], ["steps", "Steps"]])) +
          toggle("checkout.showOrderSummarySticky", "Sticky summary") +
          toggle("checkout.showCouponField", "Coupon field") +
          toggle("checkout.showGuestOption", "Guest option") +
          toggle("checkout.showTrustNote", "Trust note") +
          field("Confirm label", textInput("checkout.confirmButtonLabel")) +
          field("Trust note", textInput("checkout.trustNote"))
      )
    );
  }

  const RENDERERS = {
    global: renderGlobal,
    header: renderHeader,
    product: renderProduct,
    catalog: renderCatalog,
    footer: renderFooter,
    checkout: renderCheckout,
  };

  function renderTabs() {
    const host = $("#sectionTabs");
    if (!host) return;
    host.innerHTML = NFConfigSchema.SECTIONS.map((s) => {
      const diff = NFConfigSchema.countDiff(s.id, state.draft, NFConfigSchema.DEFAULT_DOCUMENT);
      return `<button type="button" class="nf-arch__tab ${state.section === s.id ? "is-active" : ""}" data-section="${s.id}">${esc(
        s.label
      )}${diff ? `<span class="nf-arch__tab-diff">${diff}</span>` : ""}</button>`;
    }).join("");
  }

  function renderPanel() {
    const sec = NFConfigSchema.SECTIONS.find((s) => s.id === state.section);
    const host = $("#sectionPanel");
    host.innerHTML = `
      <div class="nf-arch-meta">
        <div class="nf-arch-field" style="margin:0"><label>Store ID</label>
          <input type="number" min="0" data-meta="storeId" value="${esc(state.draft.storeId)}" /></div>
        <div class="nf-arch-field" style="margin:0"><label>Language ID</label>
          <input type="number" min="1" data-meta="languageId" value="${esc(state.draft.languageId)}" /></div>
      </div>
      <h2 class="nf-arch__section-title">${esc(sec.label)}</h2>
      <p class="nf-arch__section-desc">Unified config · preview uses real prototype pages</p>
      ${RENDERERS[state.section]()}
      <div class="nf-row-wrap" style="margin-top:12px;gap:8px">
        <button type="button" class="nf-btn nf-btn--ghost nf-btn--sm" id="resetSectionBtn">Reset section</button>
      </div>
      <div class="nf-arch-group" style="margin-top:20px">
        <h3>Presets</h3>
        <div class="nf-arch-presets">${NFConfigSchema.PRESETS.map(
          (p) =>
            `<button type="button" class="nf-arch-preset" data-preset="${esc(p.id)}"><strong>${esc(p.name)}</strong><span>${esc(
              p.desc
            )}</span></button>`
        ).join("")}</div>
      </div>
    `;
  }

  function previewUrl() {
    const sec = NFConfigSchema.SECTIONS.find((s) => s.id === state.section);
    const page = state.previewPage || (sec && sec.preview) || "home.html";
    // cache-bust + preview flag
    const base = `../pages/${page}${page.includes("?") ? "&" : "?"}nf_preview=1&t=${Date.now()}`;
    return base;
  }

  function refreshPreview(forceReload) {
    const shell = $("#frameShell");
    const frame = $("#previewFrame");
    if (shell) shell.setAttribute("data-vp", state.viewport);
    $$("[data-vp-btn]").forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-vp-btn") === state.viewport));
    if (!frame) return;
    if (forceReload || !frame.src || frame.getAttribute("data-page") !== state.previewPage) {
      frame.setAttribute("data-page", state.previewPage);
      frame.src = previewUrl();
    } else {
      // push draft into iframe via localStorage sync + reload
      applyDraftToLegacy();
      try {
        frame.contentWindow.location.reload();
      } catch (e) {
        frame.src = previewUrl();
      }
    }
  }

  function applyDraftToLegacy() {
    const flat = NFConfigSchema.flatten(state.draft);
    localStorage.setItem("nf_proto_header_settings_v1", JSON.stringify(flat));
  }

  function persistDraftQuiet() {
    state.draft = NFConfigStore.saveDraft(state.draft);
    applyDraftToLegacy();
    markDirtyUI();
  }

  function bindPanelEvents() {
    const panel = $("#sectionPanel");

    panel.addEventListener("click", (e) => {
      const pill = e.target.closest(".nf-arch-pills button");
      if (pill) {
        const path = pill.parentElement.getAttribute("data-path");
        let val = pill.getAttribute("data-val");
        if (path.endsWith("defaultLimit") || path.endsWith("columnsDesktop") || path.endsWith("columns") || path.endsWith("installmentParts") || path.endsWith("freeShippingThreshold")) {
          const num = Number(val);
          if (!Number.isNaN(num) && String(num) === val) val = num;
        }
        // menuRowGap / uiRadius stay strings
        if (path.includes("columns") || path.includes("defaultLimit")) val = Number(val);
        setPath(state.draft, path, val);
        persistDraftQuiet();
        renderPanel();
        refreshPreview(true);
        return;
      }

      const tog = e.target.closest("[data-toggle-path]");
      if (tog) {
        const path = tog.getAttribute("data-toggle-path");
        setPath(state.draft, path, tog.getAttribute("aria-checked") !== "true");
        persistDraftQuiet();
        renderPanel();
        refreshPreview(true);
        return;
      }

      const socA = e.target.closest("[data-social-active]");
      if (socA) {
        const i = Number(socA.getAttribute("data-social-active"));
        state.draft.header.socials[i].active = !state.draft.header.socials[i].active;
        persistDraftQuiet();
        renderPanel();
        refreshPreview(true);
        return;
      }

      const preset = e.target.closest("[data-preset]");
      if (preset) {
        const p = NFConfigSchema.PRESETS.find((x) => x.id === preset.getAttribute("data-preset"));
        if (p) {
          const storeId = state.draft.storeId;
          const languageId = state.draft.languageId;
          state.draft = p.apply(state.draft);
          state.draft.storeId = storeId;
          state.draft.languageId = languageId;
          persistDraftQuiet();
          renderPanel();
          refreshPreview(true);
          toast("Preset applied to draft");
        }
        return;
      }

      if (e.target.id === "resetSectionBtn") {
        state.draft = NFConfigStore.resetSection(state.draft, state.section);
        persistDraftQuiet();
        renderPanel();
        refreshPreview(true);
        toast("Section reset to defaults");
      }
    });

    panel.addEventListener("change", (e) => {
      const text = e.target.closest("[data-text-path]");
      if (text) {
        const path = text.getAttribute("data-text-path");
        let val = text.value;
        if (text.type === "number") val = Number(val);
        setPath(state.draft, path, val);
        persistDraftQuiet();
        refreshPreview(true);
      }
      const sel = e.target.closest("[data-select-path]");
      if (sel) {
        setPath(state.draft, sel.getAttribute("data-select-path"), sel.value);
        persistDraftQuiet();
        refreshPreview(true);
      }
      const meta = e.target.closest("[data-meta]");
      if (meta) {
        state.draft[meta.getAttribute("data-meta")] = Number(meta.value);
        persistDraftQuiet();
      }
      const surl = e.target.closest("[data-social-url]");
      if (surl) {
        state.draft.header.socials[Number(surl.getAttribute("data-social-url"))].url = surl.value;
        persistDraftQuiet();
      }
    });
  }

  function toast(msg) {
    if (window.NordicForm && NordicForm.toast) NordicForm.toast(msg, { variant: "success" });
    else {
      const t = document.createElement("div");
      t.className = "nf-toast";
      t.textContent = msg;
      document.body.appendChild(t);
      setTimeout(() => t.remove(), 2400);
    }
  }

  function openModal(id) {
    $(id).classList.add("is-open");
  }
  function closeModal(id) {
    $(id).classList.remove("is-open");
  }

  function init() {
    state.draft = NFConfigStore.loadDraft();
    const published = NFConfigStore.loadPublished();
    state.baseline = published ? NFConfigSchema.clone(published) : NFConfigSchema.clone(state.draft);
    // ensure draft saved
    NFConfigStore.saveDraft(state.draft);
    applyDraftToLegacy();

    const sec = NFConfigSchema.SECTIONS.find((s) => s.id === state.section);
    state.previewPage = (sec && sec.preview.split("#")[0]) || "home.html";

    renderTabs();
    renderPanel();
    bindPanelEvents();
    markDirtyUI();
    refreshPreview(true);

    $("#sectionTabs").addEventListener("click", (e) => {
      const tab = e.target.closest("[data-section]");
      if (!tab) return;
      state.section = tab.getAttribute("data-section");
      const s = NFConfigSchema.SECTIONS.find((x) => x.id === state.section);
      state.previewPage = (s.preview || "home.html").split("#")[0];
      $("#previewPageSelect").value = state.previewPage;
      renderTabs();
      renderPanel();
      refreshPreview(true);
    });

    $$("[data-vp-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.viewport = btn.getAttribute("data-vp-btn");
        refreshPreview(false);
      });
    });

    $("#previewPageSelect").addEventListener("change", (e) => {
      state.previewPage = e.target.value;
      refreshPreview(true);
    });

    $("#btnPublish").addEventListener("click", () => {
      state.draft = NFConfigStore.publish(state.draft);
      state.baseline = NFConfigSchema.clone(state.draft);
      markDirtyUI();
      refreshPreview(true);
      toast("Published to prototype storefront (localStorage)");
    });

    $("#btnSaveDraft").addEventListener("click", () => {
      persistDraftQuiet();
      toast("Draft saved (localStorage)");
    });

    $("#btnCancel").addEventListener("click", () => {
      if (!confirm("Discard unsaved draft changes and reload last baseline?")) return;
      state.draft = NFConfigSchema.clone(state.baseline);
      NFConfigStore.saveDraft(state.draft);
      applyDraftToLegacy();
      renderPanel();
      markDirtyUI();
      refreshPreview(true);
      toast("Draft reverted");
    });

    $("#btnResetAll").addEventListener("click", () => {
      if (!confirm("Reset entire theme config to defaults?")) return;
      state.draft = NFConfigStore.resetAll();
      persistDraftQuiet();
      renderPanel();
      refreshPreview(true);
      toast("Full reset");
    });

    $("#btnExport").addEventListener("click", () => {
      $("#exportArea").value = NFConfigStore.exportJSON(state.draft);
      openModal("#exportModal");
    });

    $("#btnImport").addEventListener("click", () => {
      $("#importArea").value = "";
      openModal("#importModal");
    });

    $("#doImport").addEventListener("click", () => {
      try {
        state.draft = NFConfigStore.importJSON($("#importArea").value);
        persistDraftQuiet();
        closeModal("#importModal");
        renderPanel();
        refreshPreview(true);
        toast("Imported as draft");
      } catch (err) {
        alert("Import failed: " + err.message);
      }
    });

    $$("[data-close-modal]").forEach((b) =>
      b.addEventListener("click", () => closeModal(b.getAttribute("data-close-modal")))
    );

    $("#storageLabel").textContent = NFConfigStore.storageLabel;
  }

  document.addEventListener("DOMContentLoaded", init);
})();
