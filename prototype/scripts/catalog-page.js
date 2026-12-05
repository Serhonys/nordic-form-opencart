/**
 * Category / search / specials listing behavior
 */
(function (global) {
  "use strict";

  const NFCatalogPage = {
    products: [],
    filtered: [],
    view: "grid",
    sort: "default",
    limit: 12,
    page: 1,
    filters: { stock: false, special: false, materials: [], priceMax: 120000 },

    init() {
      const mount = document.getElementById("nf-catalog");
      if (!mount) return;
      const s = NFStore.settings;
      this.view = s.catalogDefaultView || "grid";
      this.sort = s.catalogDefaultSort || "default";
      this.limit = Number(s.catalogDefaultLimit) || 12;
      const params = new URLSearchParams(location.search);
      const cat = params.get("cat") || "";
      const q = params.get("q") || "";
      const mode = mount.getAttribute("data-mode") || "category";

      // Apply Architect catalog chrome
      mount.setAttribute("data-filters", s.catalogFiltersPosition || "side");
      const stockWrap = mount.querySelector("[data-filter-stock]")?.closest("label");
      const specialRow = mount.querySelector("[data-filter-special]")?.closest("label");
      const priceGroup = mount.querySelector("[data-price-max]")?.closest(".nf-filters__group");
      const matBar = mount.querySelector(".nf-filter-bar");
      if (stockWrap && s.catalogShowFilterStock === false) stockWrap.style.display = "none";
      if (priceGroup && s.catalogShowFilterPrice === false) priceGroup.style.display = "none";
      if (matBar && s.catalogShowFilterMaterials === false) matBar.style.display = "none";
      const sortSel = mount.querySelector("[data-sort]");
      if (sortSel) sortSel.value = this.sort;
      const limSel = mount.querySelector("[data-limit]");
      if (limSel) limSel.value = String(this.limit);
      mount.querySelectorAll("[data-view]").forEach((b) => {
        b.classList.toggle("is-active", b.getAttribute("data-view") === this.view);
      });
      if (s.catalogEmptyTitle) {
        this._emptyTitle = s.catalogEmptyTitle;
        this._emptyBody = s.catalogEmptyBody;
      }

      if (mode === "search") this.products = q ? NFCatalog.search(q) : NFCatalog.products.slice();
      else if (mode === "specials") this.products = NFCatalog.specials();
      else if (mode === "manufacturer") {
        const m = params.get("m") || "";
        this.products = NFCatalog.byManufacturer(m);
      } else this.products = cat ? NFCatalog.byCategory(cat) : NFCatalog.products.slice();

      const title = document.querySelector("[data-catalog-title]");
      if (title) {
        if (mode === "search") title.textContent = q ? `Search: ${q}` : "Search";
        else if (mode === "specials") title.textContent = "Specials";
        else if (mode === "manufacturer") {
          const man = NFCatalog.manufacturers.find((x) => x.slug === params.get("m"));
          title.textContent = man ? man.name : "Manufacturer";
        } else {
          const c = NFCatalog.categories.find((x) => x.slug === cat) ||
            NFCatalog.categories.flatMap((x) => x.children || []).find((x) => x.slug === cat);
          title.textContent = c ? c.name : "Catalog";
        }
      }

      this.bind(mount);
      this.apply();
    },

    apply() {
      let list = this.products.slice();
      if (this.filters.stock) list = list.filter((p) => p.stock);
      if (this.filters.special) list = list.filter((p) => p.special || p.oldPrice);
      if (this.filters.materials.length) {
        list = list.filter((p) =>
          this.filters.materials.some((m) => (p.tags || []).join(" ").toLowerCase().includes(m.toLowerCase()) || (p.short || "").toLowerCase().includes(m.toLowerCase()))
        );
      }
      list = list.filter((p) => p.price <= this.filters.priceMax);

      if (this.sort === "price-asc") list.sort((a, b) => a.price - b.price);
      if (this.sort === "price-desc") list.sort((a, b) => b.price - a.price);
      if (this.sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
      if (this.sort === "rating") list.sort((a, b) => (b.rating || 0) - (a.rating || 0));

      this.filtered = list;
      const pages = Math.max(1, Math.ceil(list.length / this.limit));
      if (this.page > pages) this.page = pages;
      const start = (this.page - 1) * this.limit;
      const slice = list.slice(start, start + this.limit);

      const grid = document.getElementById("nf-product-grid");
      if (grid) {
        grid.classList.toggle("is-list", this.view === "list");
        NFCards.renderGrid(grid, slice);
      }
      const count = document.querySelector("[data-catalog-count]");
      if (count) count.textContent = `${list.length} products`;

      const pag = document.querySelector("[data-catalog-pagination]");
      if (pag) {
        let html = "";
        for (let i = 1; i <= pages; i++) {
          html += `<button type="button" class="${i === this.page ? "is-current" : ""}" data-page="${i}">${i}</button>`;
        }
        pag.innerHTML = html || "";
      }
    },

    bind(mount) {
      mount.addEventListener("click", (e) => {
        const page = e.target.closest("[data-page]");
        if (page) {
          this.page = Number(page.getAttribute("data-page"));
          this.apply();
        }
        const view = e.target.closest("[data-view]");
        if (view) {
          this.view = view.getAttribute("data-view");
          mount.querySelectorAll("[data-view]").forEach((b) => b.classList.toggle("is-active", b === view));
          this.apply();
        }
        const mat = e.target.closest("[data-filter-mat]");
        if (mat) {
          const v = mat.getAttribute("data-filter-mat");
          const on = !mat.classList.contains("is-active");
          mat.classList.toggle("is-active", on);
          mat.setAttribute("aria-pressed", on ? "true" : "false");
          if (on) this.filters.materials.push(v);
          else this.filters.materials = this.filters.materials.filter((x) => x !== v);
          this.page = 1;
          this.apply();
        }
      });
      mount.addEventListener("change", (e) => {
        if (e.target.matches("[data-sort]")) {
          this.sort = e.target.value;
          this.apply();
        }
        if (e.target.matches("[data-limit]")) {
          this.limit = Number(e.target.value) || 12;
          this.page = 1;
          this.apply();
        }
        if (e.target.matches("[data-filter-stock]")) {
          this.filters.stock = e.target.checked;
          this.page = 1;
          this.apply();
        }
        if (e.target.matches("[data-filter-special]")) {
          this.filters.special = e.target.checked;
          this.page = 1;
          this.apply();
        }
        if (e.target.matches("[data-price-max]")) {
          this.filters.priceMax = Number(e.target.value);
          const label = mount.querySelector("[data-price-label]");
          if (label) label.textContent = NFStore.formatMoney(this.filters.priceMax);
          this.page = 1;
          this.apply();
        }
      });
      const openFilters = document.querySelector("[data-open-filters]");
      if (openFilters) {
        openFilters.addEventListener("click", () => {
          const panel = document.querySelector(".nf-filters-panel");
          if (panel) panel.classList.toggle("is-open-mobile");
        });
      }
    },
  };

  global.NFCatalogPage = NFCatalogPage;
  document.addEventListener("DOMContentLoaded", () => NFCatalogPage.init());
})(typeof window !== "undefined" ? window : globalThis);
