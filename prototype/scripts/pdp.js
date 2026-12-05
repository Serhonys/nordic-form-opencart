/**
 * PDP — AERO-inspired product page interactions (demo pricing labeled)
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

  const NFPdp = {
    product: null,
    selection: {},
    qty: 1,
    bpUnit: "cm",

    init() {
      const params = new URLSearchParams(location.search);
      const id = params.get("id") || "aero-04";
      this.product = NFCatalog.getProduct(id);
      const mount = document.getElementById("nf-pdp");
      if (!mount) return;
      if (!this.product) {
        mount.innerHTML = `<div class="nf-empty"><p class="nf-title">Product not found</p><a href="category.html">Back to catalog</a></div>`;
        return;
      }
      // defaults
      Object.keys(this.product.options || {}).forEach((key) => {
        const g = this.product.options[key];
        if (!g || !g.values) {
          this.selection[key] = "";
          return;
        }
        if (g.type === "checkbox") this.selection[key] = [];
        else this.selection[key] = g.values[0].id;
      });
      mount.innerHTML = this.render();
      this.bind(mount);
      this.syncPrices(mount);
      if (NordicForm) {
        NordicForm.init(mount);
        NordicForm.initReveal();
      }
    },

    unit() {
      return NFStore.productUnitPrice(this.product, this.selection);
    },
    oldUnit() {
      return NFStore.productOldUnitPrice(this.product, this.selection);
    },

    renderOptions() {
      const p = this.product;
      const s = NFStore.settings;
      return Object.keys(p.options || {})
        .map((key) => {
          const g = p.options[key];
          if (!g) return "";
          if (g.type === "radio-image") {
            return `<div class="nf-options" data-opt-group="${esc(key)}">
              <div class="nf-options__head"><h3 class="nf-options__title">${esc(g.name)}</h3>
                <span class="nf-options__value">Selected: <strong data-opt-label="${esc(key)}"></strong></span></div>
              <div class="nf-swatches" data-nf-press-group>${g.values
                .map(
                  (v) =>
                    `<button type="button" class="nf-swatch ${this.selection[key] === v.id ? "is-active" : ""}" data-opt="${esc(key)}" data-value="${esc(v.id)}" aria-pressed="${
                      this.selection[key] === v.id
                    }" title="${esc(v.name)}"><span style="background:${esc(v.swatch)}"></span></button>`
                )
                .join("")}</div>
            </div>`;
          }
          if (g.type === "radio" || g.type === "select") {
            return `<div class="nf-options" data-opt-group="${esc(key)}">
              <div class="nf-options__head"><h3 class="nf-options__title">${esc(g.name)}</h3></div>
              <div class="nf-option-grid nf-option-grid--2" data-nf-press-group style="margin-top:8px">${g.values
                .map(
                  (v) =>
                    `<button type="button" class="nf-option ${this.selection[key] === v.id ? "is-active" : ""}" data-opt="${esc(key)}" data-value="${esc(v.id)}" aria-pressed="${
                      this.selection[key] === v.id
                    }"><span class="nf-option__name">${esc(v.name)}</span><span class="nf-option__meta">${
                      v.delta ? `+${NFStore.formatMoney(v.delta)}` : "+0"
                    }</span></button>`
                )
                .join("")}</div>
            </div>`;
          }
          if (g.type === "checkbox") {
            if (s.cardDensity === "compact") return "";
            return `<div class="nf-accordion" data-nf-accordion data-opt-group="${esc(key)}">
              <div class="nf-accordion__item is-open">
                <button type="button" class="nf-accordion__trigger" aria-expanded="true">${esc(g.name)} <span class="nf-accordion__icon">+</span></button>
                <div class="nf-accordion__panel"><div class="nf-extra-list">${g.values
                  .map(
                    (v) => `<div class="nf-extra">
                    <label class="nf-check"><input type="checkbox" data-opt-check="${esc(key)}" data-value="${esc(v.id)}" ${
                      (this.selection[key] || []).includes(v.id) ? "checked" : ""
                    } /><span class="nf-check__box"></span><span>${esc(v.name)}</span></label>
                    <span class="nf-option__meta">+${NFStore.formatMoney(v.delta)}</span>
                  </div>`
                  )
                  .join("")}</div></div>
              </div>
            </div>`;
          }
          if (g.type === "text" || g.type === "date" || g.type === "file") {
            return `<div class="nf-field" data-opt-group="${esc(key)}">
              <label class="nf-field__label">${esc(g.name)}</label>
              <input class="nf-input" type="${g.type === "text" ? "text" : g.type}" data-opt-input="${esc(key)}" placeholder="${esc(g.placeholder || "")}" />
            </div>`;
          }
          return "";
        })
        .join("");
    },

    renderGallery() {
      const mode = NFStore.settings.galleryMode || "grid";
      const imgs = this.product.images || [];
      if (mode === "slider-left" || mode === "slider-bottom") {
        return `<div class="nf-gallery" data-nf-gallery>
          <div class="nf-gallery__filters nf-no-scrollbar" data-nf-press-group>
            <button type="button" class="nf-chip is-active" data-gfilter="all">All</button>
            <button type="button" class="nf-chip" data-gfilter="studio">Studio</button>
            <button type="button" class="nf-chip" data-gfilter="detail">Detail</button>
            <button type="button" class="nf-chip" data-gfilter="interior">Interior</button>
          </div>
          <div class="nf-gallery--slider ${mode === "slider-left" ? "is-thumbs-left" : ""}">
            ${mode === "slider-left" ? this.thumbs(imgs) : ""}
            <div>
              <div class="nf-gallery__stage" data-nf-gallery-stage>
                <img src="${esc(imgs[0].src)}" alt="${esc(this.product.name)}" data-main-img />
                <button type="button" class="nf-gallery__nav nf-gallery__nav--prev">←</button>
                <button type="button" class="nf-gallery__nav nf-gallery__nav--next">→</button>
              </div>
              ${mode === "slider-bottom" ? this.thumbs(imgs) : ""}
              <div class="nf-between" style="margin-top:8px"><span class="nf-gallery__counter">1 / ${imgs.length}</span>
                <span class="nf-mono" style="font-size:11px" data-fabric-label></span></div>
            </div>
          </div>
        </div>`;
      }
      return `<div class="nf-gallery">
        <div class="nf-gallery__filters nf-no-scrollbar" data-nf-press-group>
          <button type="button" class="nf-chip is-active" data-gfilter="all">All</button>
          <button type="button" class="nf-chip" data-gfilter="studio">Studio</button>
          <button type="button" class="nf-chip" data-gfilter="detail">Detail</button>
          <button type="button" class="nf-chip" data-gfilter="interior">Interior</button>
        </div>
        <div class="nf-gallery__grid">${imgs
          .map(
            (im, i) => `<button type="button" class="nf-gallery__item" data-gcat="${esc(im.cat || "studio")}" data-lightbox="${i}">
            <img class="gallery-img" src="${esc(im.src)}" alt="" />
            <span class="nf-gallery__caption"><span>${esc(im.cat || "studio")}</span><span class="nf-mono">↗</span></span>
          </button>`
          )
          .join("")}</div>
      </div>`;
    },

    thumbs(imgs) {
      return `<div class="nf-gallery__thumbs">${imgs
        .map(
          (im, i) =>
            `<button type="button" class="nf-gallery__thumb ${i === 0 ? "is-active" : ""}"><img src="${esc(im.src)}" alt="" /></button>`
        )
        .join("")}</div>`;
    },

    blueprint() {
      if (!NFStore.settings.showBlueprint || NFStore.settings.cardDensity === "compact") return "";
      const d = this.currentDims();
      return `<div class="nf-plane" style="padding:12px;margin-top:12px" data-blueprint>
        <div class="nf-between"><span class="nf-label">Blueprint</span>
          <div class="nf-btn-group" data-nf-press-group>
            <button type="button" class="nf-pill is-active" data-bp-unit="cm">cm</button>
            <button type="button" class="nf-pill" data-bp-unit="mm">mm</button>
          </div>
        </div>
        <svg viewBox="0 0 420 220" class="w-full" style="width:100%;margin-top:8px" stroke="#111" fill="none" stroke-width="1.5">
          <rect x="70" y="40" width="120" height="140" rx="8"/>
          <rect x="240" y="70" width="140" height="110" rx="8"/>
          <line x1="34" y1="45" x2="34" y2="178" stroke="#DC2626" stroke-width="1"/>
          <text id="svgDimH" x="6" y="115" font-family="JetBrains Mono" font-size="10" fill="#DC2626" stroke="none">${d.h} cm</text>
          <line x1="66" y1="195" x2="190" y2="195" stroke="#DC2626" stroke-width="1"/>
          <text id="svgDimD" x="100" y="212" font-family="JetBrains Mono" font-size="10" fill="#DC2626" stroke="none">${d.d} cm</text>
          <line x1="245" y1="195" x2="375" y2="195" stroke="#DC2626" stroke-width="1"/>
          <text id="svgDimW" x="290" y="212" font-family="JetBrains Mono" font-size="10" fill="#DC2626" stroke="none">${d.w} cm</text>
        </svg>
      </div>`;
    },

    currentDims() {
      const sizeOpt = this.product.options && this.product.options.size;
      if (sizeOpt) {
        const v = sizeOpt.values.find((x) => x.id === this.selection.size);
        if (v && v.dims) return v.dims;
      }
      return this.product.dims || { w: 0, d: 0, h: 0 };
    },

    render() {
      const p = this.product;
      const s = NFStore.settings;
      const related = NFCatalog.relatedOf(p);
      const reviews = NFCatalog.reviews.filter((r) => r.productId === p.id);

      return `
      <nav class="nf-breadcrumbs nf-shell" style="padding-top:16px">
        <a href="home.html">Home</a><span class="nf-breadcrumbs__sep">/</span>
        <a href="category.html?cat=${esc(p.category)}">${esc(p.category)}</a><span class="nf-breadcrumbs__sep">/</span>
        <span aria-current="page">${esc(p.name)}</span>
      </nav>
      <div class="nf-shell nf-page">
        <div class="nf-product-layout">
          <div class="nf-gallery-region">${this.renderGallery()}</div>
          <div class="nf-buy-region nf-sticky-buy">
            <div class="nf-plane" style="padding:1.25rem">
              <div class="nf-between">
                <span class="nf-mono" style="font-size:11px">${esc(p.sku)}</span>
                ${p.stock ? `<span class="nf-stock"><span class="nf-stock__pulse"></span>${esc(p.stockText)}</span>` : `<span class="nf-muted">${esc(p.stockText)}</span>`}
              </div>
              <h1 class="nf-title-lg" style="margin-top:8px">${esc(p.name)}</h1>
              <p class="nf-lede" style="margin-top:8px">${esc(p.short)}</p>
              <div class="nf-pdp-note">Demo price UI — production must use server/tax/currency authority (not client BASE_PRICE).</div>
              <div class="nf-price nf-price--lg" data-price-block ${s.showDiscount ? "" : 'data-hide-discount="1"'}>
                <span class="nf-price__current" data-price-current></span>
                <span class="nf-price__old" data-price-old></span>
                <span class="nf-price__save" data-price-save></span>
              </div>
              ${
                s.showInstallment
                  ? `<p class="nf-installment" data-installment>or <strong data-inst-val></strong> · 0% × ${s.installmentParts}</p>`
                  : ""
              }
              ${
                s.showUrgency
                  ? `<div class="nf-urgency"><strong>Limited series</strong> · batch demo · ${p.qty} left</div>`
                  : ""
              }
              ${this.renderOptions()}
              ${
                s.showShippingBar
                  ? `<div class="nf-progress" style="margin:14px 0"><div class="nf-progress__label">Free shipping from ${NFStore.formatMoney(
                      s.freeShippingThreshold
                    )}</div><div class="nf-progress__track"><div class="nf-progress__fill" data-ship-fill style="width:0%"></div></div></div>`
                  : ""
              }
              <div class="nf-row" style="margin-top:12px;gap:10px">
                <div class="nf-qty" data-nf-qty data-min="1" data-max="99">
                  <button type="button" data-qty="dec">−</button>
                  <input type="number" value="1" min="1" data-pdp-qty />
                  <button type="button" data-qty="inc">+</button>
                </div>
                <button type="button" class="nf-btn nf-btn--accent nf-btn--block" data-pdp-atc style="flex:1">Add to cart</button>
                <button type="button" class="nf-icon-btn" data-pdp-wish aria-label="Wishlist">${NFStore.isWished(p.id) ? "♥" : "♡"}</button>
              </div>
              ${
                s.showOneClick
                  ? `<button type="button" class="nf-btn nf-btn--ghost nf-btn--block" style="margin-top:8px" data-nf-open="#nfOneClick">One-click buy</button>`
                  : ""
              }
              ${this.blueprint()}
              <div class="nf-row-wrap" style="margin-top:12px">
                <button type="button" class="nf-btn nf-btn--quiet nf-btn--sm" data-compare="${esc(p.id)}">Compare</button>
                <a class="nf-btn nf-btn--quiet nf-btn--sm" href="architect.html">Product UI settings</a>
              </div>
            </div>
          </div>
        </div>

        <section class="nf-section" data-nf-tabs>
          <div class="nf-tabs">
            <div class="nf-tabs__list" role="tablist">
              <button type="button" class="nf-tabs__tab is-active" data-tab="concept" aria-selected="true">Concept</button>
              <button type="button" class="nf-tabs__tab" data-tab="specs" aria-selected="false">Specs</button>
              <button type="button" class="nf-tabs__tab" data-tab="blueprint" aria-selected="false">Blueprint</button>
              <button type="button" class="nf-tabs__tab" data-tab="reviews" aria-selected="false">Reviews <span class="nf-badge nf-badge--soft">${reviews.length}</span></button>
              <button type="button" class="nf-tabs__tab" data-tab="delivery" aria-selected="false">Delivery</button>
            </div>
            <div class="nf-tabs__panel is-active" data-panel="concept"><p class="nf-lede">${esc(p.description)}</p></div>
            <div class="nf-tabs__panel" data-panel="specs" hidden>
              <dl class="nf-stack-sm" data-specs></dl>
            </div>
            <div class="nf-tabs__panel" data-panel="blueprint" hidden>${this.blueprint()}</div>
            <div class="nf-tabs__panel" data-panel="reviews" hidden>
              <div class="nf-stack" id="reviewsList">${reviews
                .map(
                  (r) => `<div class="nf-plane" style="padding:12px"><strong>${esc(r.author)}</strong> · ${"★".repeat(r.rating)}
                  <p class="nf-lede" style="margin-top:6px">${esc(r.text)}</p></div>`
                )
                .join("")}</div>
              <form class="nf-form" style="margin-top:16px" data-review-form>
                <div class="nf-field"><label class="nf-field__label">Your review</label><textarea class="nf-textarea" name="text" required></textarea></div>
                <button class="nf-btn nf-btn--accent" type="submit">Submit (demo)</button>
              </form>
            </div>
            <div class="nf-tabs__panel" data-panel="delivery" hidden>
              <p class="nf-lede">${esc((NFCatalog.info.find((i) => i.id === "delivery") || {}).body || "")}</p>
            </div>
          </div>
        </section>

        <section class="nf-section">
          <div class="nf-section__head"><h2>Complete the set</h2></div>
          <div class="nf-product-grid" id="relatedGrid"></div>
        </section>
      </div>

      <div class="nf-mobile-buy">
        <div><div class="nf-mono" style="font-size:12px" data-price-current></div></div>
        <button type="button" class="nf-btn nf-btn--accent" data-pdp-atc style="flex:1">Add</button>
      </div>

      <div class="nf-modal" id="nfOneClick" aria-hidden="true" data-overlay="#nfOverlay">
        <div class="nf-modal__header"><h3 class="nf-title">One-click</h3><button type="button" class="nf-icon-btn" data-nf-close="#nfOneClick">×</button></div>
        <div class="nf-modal__body"><div class="nf-field"><label class="nf-field__label">Phone</label><input class="nf-input nf-mono" placeholder="+7 …" /></div></div>
        <div class="nf-modal__footer"><button type="button" class="nf-btn nf-btn--accent" data-oneclick-send>Send</button></div>
      </div>
      <div class="nf-lightbox" id="nfLightbox" aria-hidden="true">
        <button type="button" class="nf-lightbox__close" data-nf-close="#nfLightbox">×</button>
        <img alt="" />
      </div>`;
    },

    syncPrices(root) {
      const unit = this.unit();
      const old = this.oldUnit();
      const parts = NFStore.settings.installmentParts || 4;
      root.querySelectorAll("[data-price-current]").forEach((n) => {
        n.textContent = NFStore.formatMoney(unit);
      });
      root.querySelectorAll("[data-price-old]").forEach((n) => {
        if (!old || !NFStore.settings.showDiscount) {
          n.hidden = true;
          return;
        }
        n.hidden = false;
        n.textContent = NFStore.formatMoney(old);
      });
      root.querySelectorAll("[data-price-save]").forEach((n) => {
        if (!old || !NFStore.settings.showDiscount) {
          n.hidden = true;
          return;
        }
        n.hidden = false;
        const pct = Math.round((1 - unit / old) * 100);
        n.textContent = `−${pct}% · save ${NFStore.formatMoney(old - unit)}`;
      });
      root.querySelectorAll("[data-inst-val]").forEach((n) => {
        n.textContent = NFStore.formatMoney(Math.round(unit / parts));
      });
      const fill = root.querySelector("[data-ship-fill]");
      if (fill) {
        const thr = NFStore.settings.freeShippingThreshold || 50000;
        const cartish = NFStore.cartSubtotal() + unit * this.qty;
        fill.style.width = `${Math.min(100, Math.round((cartish / thr) * 100))}%`;
      }
      // labels
      Object.keys(this.product.options || {}).forEach((key) => {
        const g = this.product.options[key];
        const label = root.querySelector(`[data-opt-label="${key}"]`);
        if (!label || !g || !g.values) return;
        const v = g.values.find((x) => x.id === this.selection[key]);
        label.textContent = v ? v.name : "";
      });
      const fl = root.querySelector("[data-fabric-label]");
      if (fl && this.product.options.fabric) {
        const v = this.product.options.fabric.values.find((x) => x.id === this.selection.fabric);
        if (v) fl.textContent = v.name;
      }
      // specs
      const specs = root.querySelector("[data-specs]");
      if (specs) {
        const rows = Object.assign({}, pAttrs(this.product), {
          Size: labelOf(this.product, "size", this.selection.size),
          Fabric: labelOf(this.product, "fabric", this.selection.fabric),
          Frame: labelOf(this.product, "frame", this.selection.frame),
        });
        specs.innerHTML = Object.keys(rows)
          .filter((k) => rows[k])
          .map(
            (k) =>
              `<div class="nf-between"><dt class="nf-muted">${esc(k)}</dt><dd class="nf-mono" style="margin:0">${esc(rows[k])}</dd></div>`
          )
          .join("");
      }
      // blueprint dims
      const d = this.currentDims();
      const mul = this.bpUnit === "mm" ? 10 : 1;
      const unitLabel = this.bpUnit;
      [["svgDimH", d.h], ["svgDimD", d.d], ["svgDimW", d.w]].forEach(([id, val]) => {
        root.querySelectorAll("#" + id).forEach((n) => {
          n.textContent = `${val * mul} ${unitLabel}`;
        });
      });
    },

    bind(root) {
      NFCards.renderGrid("#relatedGrid", NFCatalog.relatedOf(this.product));

      root.addEventListener("click", (e) => {
        const opt = e.target.closest("[data-opt]");
        if (opt) {
          const key = opt.getAttribute("data-opt");
          this.selection[key] = opt.getAttribute("data-value");
          root.querySelectorAll(`[data-opt="${key}"]`).forEach((b) => {
            const on = b === opt;
            b.classList.toggle("is-active", on);
            b.setAttribute("aria-pressed", on ? "true" : "false");
          });
          this.syncPrices(root);
        }
        const bp = e.target.closest("[data-bp-unit]");
        if (bp) {
          this.bpUnit = bp.getAttribute("data-bp-unit");
          root.querySelectorAll("[data-bp-unit]").forEach((b) => b.classList.toggle("is-active", b === bp));
          this.syncPrices(root);
        }
        const gfilter = e.target.closest("[data-gfilter]");
        if (gfilter) {
          const f = gfilter.getAttribute("data-gfilter");
          root.querySelectorAll("[data-gfilter]").forEach((b) => b.classList.toggle("is-active", b === gfilter));
          root.querySelectorAll(".nf-gallery__item").forEach((item) => {
            item.style.display = f === "all" || item.getAttribute("data-gcat") === f ? "" : "none";
          });
        }
        const lb = e.target.closest("[data-lightbox]");
        if (lb) {
          const i = Number(lb.getAttribute("data-lightbox"));
          const img = this.product.images[i];
          const box = document.getElementById("nfLightbox");
          if (box && img) {
            box.querySelector("img").src = img.src;
            NordicForm.open(box);
          }
        }
        if (e.target.closest("[data-pdp-atc]")) {
          const meta = Object.keys(this.selection)
            .map((k) => {
              const g = this.product.options[k];
              if (!g) return "";
              if (g.type === "checkbox") {
                return (this.selection[k] || [])
                  .map((id) => (g.values.find((v) => v.id === id) || {}).name)
                  .filter(Boolean)
                  .join(", ");
              }
              return labelOf(this.product, k, this.selection[k]);
            })
            .filter(Boolean)
            .join(" · ");
          const qtyInput = root.querySelector("[data-pdp-qty]");
          const qty = qtyInput ? Number(qtyInput.value) || 1 : this.qty;
          NFStore.addToCart({
            productId: this.product.id,
            name: this.product.name,
            sku: this.product.sku,
            price: this.unit(),
            qty,
            meta,
            options: Object.assign({}, this.selection),
          });
          const btn = e.target.closest("[data-pdp-atc]");
          btn.classList.add("nf-btn--confirmed");
          btn.textContent = "Added";
          setTimeout(() => {
            btn.classList.remove("nf-btn--confirmed");
            btn.textContent = btn.closest(".nf-mobile-buy") ? "Add" : "Add to cart";
          }, 1400);
          NFChrome.openCart();
        }
        if (e.target.closest("[data-pdp-wish]")) {
          const on = NFStore.toggleWish(this.product.id);
          root.querySelectorAll("[data-pdp-wish]").forEach((b) => (b.textContent = on ? "♥" : "♡"));
        }
        if (e.target.closest("[data-oneclick-send]")) {
          NordicForm.close(document.getElementById("nfOneClick"));
          NordicForm.toast("Callback requested (demo)", { variant: "success" });
        }
      });

      root.addEventListener("change", (e) => {
        const cb = e.target.closest("[data-opt-check]");
        if (cb) {
          const key = cb.getAttribute("data-opt-check");
          const val = cb.getAttribute("data-value");
          const set = new Set(this.selection[key] || []);
          if (cb.checked) set.add(val);
          else set.delete(val);
          this.selection[key] = Array.from(set);
          this.syncPrices(root);
        }
        if (e.target.matches("[data-pdp-qty]")) {
          this.qty = Number(e.target.value) || 1;
          this.syncPrices(root);
        }
      });

      root.addEventListener("submit", (e) => {
        if (!e.target.matches("[data-review-form]")) return;
        e.preventDefault();
        const text = new FormData(e.target).get("text");
        const list = root.querySelector("#reviewsList");
        if (list) {
          list.insertAdjacentHTML(
            "afterbegin",
            `<div class="nf-plane" style="padding:12px"><strong>You</strong> · ★★★★★<p class="nf-lede" style="margin-top:6px">${esc(
              text
            )}</p></div>`
          );
        }
        e.target.reset();
        NordicForm.toast("Review added (demo)", { variant: "success" });
      });
    },
  };

  function labelOf(product, key, id) {
    const g = product.options && product.options[key];
    if (!g || !g.values) return "";
    const v = g.values.find((x) => x.id === id);
    return v ? v.name : "";
  }
  function pAttrs(product) {
    return product.attrs || {};
  }

  global.NFPdp = NFPdp;
  document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("nf-pdp")) NFPdp.init();
  });
})(typeof window !== "undefined" ? window : globalThis);
