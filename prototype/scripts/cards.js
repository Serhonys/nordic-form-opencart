/**
 * Product card + listing helpers
 */
(function (global) {
  "use strict";

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const NFCards = {
    productCard(p, opts) {
      if (!p) return "";
      const o = opts || {};
      const img = (p.images && p.images[0] && p.images[0].src) || "";
      const wish = NFStore.isWished(p.id);
      const badge =
        p.special || p.oldPrice
          ? `<span class="nf-product__badge"><span class="nf-badge nf-badge--sale">${
              p.specialPct ? `−${p.specialPct}%` : "Sale"
            }</span></span>`
          : "";
      return `<article class="nf-product nf-reveal ${o.compact ? "is-compact" : ""}" data-product-id="${esc(p.id)}">
        <div class="nf-product__media">
          <a href="product.html?id=${esc(p.id)}"><img src="${esc(img)}" alt="${esc(p.name)}" loading="lazy" /></a>
          ${badge}
          <button type="button" class="nf-product__wish" data-wish="${esc(p.id)}" aria-label="Wishlist">${wish ? "♥" : "♡"}</button>
        </div>
        <div class="nf-product__body">
          <div class="nf-product__sku">${esc(p.sku)}</div>
          <h3 class="nf-product__name"><a href="product.html?id=${esc(p.id)}">${esc(p.name)}</a></h3>
          <p class="nf-product__meta">${esc(p.short || "")}</p>
          <div class="nf-product__footer">
            <div class="nf-price nf-price--sm">
              <span class="nf-price__current">${NFStore.formatMoney(p.price)}</span>
              ${p.oldPrice ? `<span class="nf-price__old">${NFStore.formatMoney(p.oldPrice)}</span>` : ""}
            </div>
            <div class="nf-row">
              ${
                NFStore.settings.catalogShowCompareOnCard === false
                  ? ""
                  : `<button type="button" class="nf-btn nf-btn--sm nf-btn--ghost" data-compare="${esc(p.id)}">Cmp</button>`
              }
              ${
                NFStore.settings.catalogShowQuickAdd === false
                  ? ""
                  : `<button type="button" class="nf-btn nf-btn--sm nf-btn--accent" data-quick-add="${esc(p.id)}" ${p.stock ? "" : "disabled"}>Add</button>`
              }
            </div>
          </div>
        </div>
      </article>`;
    },

    renderGrid(target, products, opts) {
      const node = typeof target === "string" ? document.querySelector(target) : target;
      if (!node) return;
      if (!products || !products.length) {
        const title = (NFStore.settings && NFStore.settings.catalogEmptyTitle) || "No products";
        const body = (NFStore.settings && NFStore.settings.catalogEmptyBody) || "Try clearing filters.";
        node.innerHTML = `<div class="nf-empty"><p class="nf-title">${title}</p><p class="nf-lede">${body}</p><a class="nf-btn nf-btn--accent" href="category.html">Browse catalog</a></div>`;
        return;
      }
      node.innerHTML = products.map((p) => this.productCard(p, opts)).join("");
      if (global.NordicForm) NordicForm.initReveal();
    },

    bindListActions(root) {
      const scope = root || document;
      scope.addEventListener("click", (e) => {
        const wish = e.target.closest("[data-wish]");
        if (wish) {
          const id = wish.getAttribute("data-wish");
          const on = NFStore.toggleWish(id);
          wish.textContent = on ? "♥" : "♡";
          if (NordicForm) NordicForm.toast(on ? "Saved to wishlist" : "Removed from wishlist");
        }
        const cmp = e.target.closest("[data-compare]");
        if (cmp) {
          const id = cmp.getAttribute("data-compare");
          const on = NFStore.toggleCompare(id);
          if (on && NordicForm) NordicForm.toast("Added to compare");
        }
        const add = e.target.closest("[data-quick-add]");
        if (add) {
          const p = NFCatalog.getProduct(add.getAttribute("data-quick-add"));
          if (!p) return;
          NFStore.addToCart({
            productId: p.id,
            name: p.name,
            sku: p.sku,
            price: p.price,
            qty: 1,
            meta: "Quick add",
          });
          if (NFChrome) NFChrome.openCart();
        }
      });
    },
  };

  global.NFCards = NFCards;
  document.addEventListener("DOMContentLoaded", () => NFCards.bindListActions(document));
})(typeof window !== "undefined" ? window : globalThis);
