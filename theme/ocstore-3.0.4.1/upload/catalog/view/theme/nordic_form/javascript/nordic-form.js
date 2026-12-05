/**
 * NORDIC FORM — lightweight interactive helpers for design-system docs / theme JS.
 * No framework dependency. Prefer progressive enhancement.
 */
(function (global) {
  "use strict";

  const NF = {
    qs: (sel, root) => (root || document).querySelector(sel),
    qsa: (sel, root) => Array.from((root || document).querySelectorAll(sel)),

    prefersReducedMotion() {
      return global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches;
    },

    setAccent(value) {
      const map = {
        ink: true,
        forest: true,
        crimson: true,
        azure: true,
        "#111111": "ink",
        "#16A34A": "forest",
        "#16a34a": "forest",
        "#DC2626": "crimson",
        "#dc2626": "crimson",
        "#2563EB": "azure",
        "#2563eb": "azure",
      };
      let key = value;
      if (map[value] && map[value] !== true) key = map[value];
      if (!map[key]) key = "ink";
      document.documentElement.setAttribute("data-nf-accent", key);
      return key;
    },

    setRadius(px) {
      const n = String(px);
      if (!["0", "8", "14"].includes(n)) return;
      document.documentElement.setAttribute("data-nf-radius", n);
    },

    setBorderStyle(style) {
      if (!["air", "hairline", "contrast"].includes(style)) return;
      document.documentElement.setAttribute("data-nf-border", style);
    },

    setMenuGap(px) {
      const n = String(px);
      if (!["12", "16", "20"].includes(n)) return;
      document.documentElement.setAttribute("data-nf-menu-gap", n);
    },

    /* ——— Tabs ——— */
    initTabs(root) {
      const scope = root || document;
      this.qsa("[data-nf-tabs]", scope).forEach((tabs) => {
        const list = tabs.querySelector(".nf-tabs__list");
        if (!list) return;
        list.addEventListener("click", (e) => {
          const tab = e.target.closest(".nf-tabs__tab");
          if (!tab || !tabs.contains(tab)) return;
          const id = tab.getAttribute("data-tab") || tab.getAttribute("aria-controls");
          this.qsa(".nf-tabs__tab", tabs).forEach((t) => {
            t.classList.toggle("is-active", t === tab);
            t.setAttribute("aria-selected", t === tab ? "true" : "false");
          });
          this.qsa(".nf-tabs__panel", tabs).forEach((p) => {
            const match =
              p.id === id ||
              p.getAttribute("data-panel") === tab.getAttribute("data-tab");
            p.classList.toggle("is-active", match);
            p.hidden = !match;
          });
        });
      });
    },

    /* ——— Accordion ——— */
    initAccordion(root) {
      const scope = root || document;
      this.qsa("[data-nf-accordion]", scope).forEach((acc) => {
        acc.addEventListener("click", (e) => {
          const trigger = e.target.closest(".nf-accordion__trigger");
          if (!trigger || !acc.contains(trigger)) return;
          const item = trigger.closest(".nf-accordion__item");
          const multi = acc.hasAttribute("data-multi");
          if (!multi) {
            this.qsa(".nf-accordion__item", acc).forEach((it) => {
              if (it !== item) {
                it.classList.remove("is-open");
                const t = it.querySelector(".nf-accordion__trigger");
                if (t) t.setAttribute("aria-expanded", "false");
              }
            });
          }
          const open = !item.classList.contains("is-open");
          item.classList.toggle("is-open", open);
          trigger.setAttribute("aria-expanded", open ? "true" : "false");
        });
      });
    },

    /* ——— Toggle ——— */
    initToggles(root) {
      const scope = root || document;
      this.qsa(".nf-toggle[role='switch']", scope).forEach((btn) => {
        btn.addEventListener("click", () => {
          const on = btn.getAttribute("aria-checked") !== "true";
          btn.setAttribute("aria-checked", on ? "true" : "false");
          btn.classList.toggle("is-on", on);
          btn.dispatchEvent(new CustomEvent("nf:toggle", { detail: { on }, bubbles: true }));
        });
      });
    },

    /* ——— Dropdown ——— */
    initDropdowns(root) {
      const scope = root || document;
      this.qsa("[data-nf-dropdown]", scope).forEach((dd) => {
        const trigger = dd.querySelector("[data-nf-dropdown-trigger]");
        if (!trigger) return;
        trigger.addEventListener("click", (e) => {
          e.stopPropagation();
          const open = !dd.classList.contains("is-open");
          this.qsa("[data-nf-dropdown].is-open").forEach((other) => {
            if (other !== dd) other.classList.remove("is-open");
          });
          dd.classList.toggle("is-open", open);
          trigger.setAttribute("aria-expanded", open ? "true" : "false");
        });
      });
      document.addEventListener("click", () => {
        this.qsa("[data-nf-dropdown].is-open").forEach((dd) => {
          dd.classList.remove("is-open");
          const t = dd.querySelector("[data-nf-dropdown-trigger]");
          if (t) t.setAttribute("aria-expanded", "false");
        });
      });
    },

    /* ——— Modal / Drawer ——— */
    open(el) {
      if (!el) return;
      el.classList.add("is-open");
      el.setAttribute("aria-hidden", "false");
      const overlay = document.querySelector(el.getAttribute("data-overlay") || "#nfOverlay");
      if (overlay) overlay.classList.add("is-open");
      document.documentElement.style.overflow = "hidden";
    },
    close(el) {
      if (!el) return;
      el.classList.remove("is-open");
      el.setAttribute("aria-hidden", "true");
      const openModals = this.qsa(".nf-modal.is-open, .nf-drawer.is-open, .nf-lightbox.is-open");
      if (!openModals.length) {
        this.qsa(".nf-overlay.is-open").forEach((o) => o.classList.remove("is-open"));
        document.documentElement.style.overflow = "";
      }
    },
    initOverlays() {
      document.addEventListener("click", (e) => {
        const openBtn = e.target.closest("[data-nf-open]");
        if (openBtn) {
          const target = document.querySelector(openBtn.getAttribute("data-nf-open"));
          this.open(target);
        }
        const closeBtn = e.target.closest("[data-nf-close]");
        if (closeBtn) {
          const sel = closeBtn.getAttribute("data-nf-close");
          const target = sel ? document.querySelector(sel) : closeBtn.closest(".nf-modal, .nf-drawer, .nf-lightbox");
          this.close(target);
        }
        if (e.target.classList && e.target.classList.contains("nf-overlay")) {
          this.qsa(".nf-modal.is-open, .nf-drawer.is-open").forEach((m) => this.close(m));
          e.target.classList.remove("is-open");
          document.documentElement.style.overflow = "";
        }
      });
      document.addEventListener("keydown", (e) => {
        if (e.key !== "Escape") return;
        this.qsa(".nf-modal.is-open, .nf-drawer.is-open, .nf-lightbox.is-open").forEach((m) => this.close(m));
      });
    },

    /* ——— Toast ——— */
    toast(message, opts) {
      const options = opts || {};
      let region = document.querySelector(".nf-toast-region");
      if (!region) {
        region = document.createElement("div");
        region.className = "nf-toast-region";
        region.setAttribute("aria-live", "polite");
        document.body.appendChild(region);
      }
      const el = document.createElement("div");
      el.className = "nf-toast" + (options.variant ? " nf-toast--" + options.variant : "");
      el.innerHTML =
        '<span class="nf-toast__msg"></span><button type="button" class="nf-toast__close" aria-label="Close">×</button>';
      el.querySelector(".nf-toast__msg").textContent = message;
      const remove = () => {
        el.remove();
      };
      el.querySelector(".nf-toast__close").addEventListener("click", remove);
      region.appendChild(el);
      const ttl = options.duration != null ? options.duration : 3200;
      if (ttl > 0) setTimeout(remove, ttl);
      return el;
    },

    /* ——— Option / chip / pill press ——— */
    initPressGroups(root) {
      const scope = root || document;
      this.qsa("[data-nf-press-group]", scope).forEach((group) => {
        const multi = group.hasAttribute("data-multi");
        group.addEventListener("click", (e) => {
          const btn = e.target.closest("[data-nf-press], .nf-chip, .nf-pill, .nf-option, .nf-swatch");
          if (!btn || !group.contains(btn)) return;
          if (multi) {
            const on = !btn.classList.contains("is-active");
            btn.classList.toggle("is-active", on);
            btn.setAttribute("aria-pressed", on ? "true" : "false");
          } else {
            this.qsa("[data-nf-press], .nf-chip, .nf-pill, .nf-option, .nf-swatch", group).forEach((b) => {
              const on = b === btn;
              b.classList.toggle("is-active", on);
              b.setAttribute("aria-pressed", on ? "true" : "false");
            });
          }
          group.dispatchEvent(
            new CustomEvent("nf:press", {
              detail: { value: btn.getAttribute("data-value"), el: btn },
              bubbles: true,
            })
          );
        });
      });
    },

    /* ——— Qty ——— */
    initQty(root) {
      const scope = root || document;
      this.qsa("[data-nf-qty]", scope).forEach((wrap) => {
        const input = wrap.querySelector("input");
        const min = Number(wrap.getAttribute("data-min") || input.min || 1);
        const max = Number(wrap.getAttribute("data-max") || input.max || 99);
        wrap.addEventListener("click", (e) => {
          const btn = e.target.closest("[data-qty]");
          if (!btn) return;
          let v = Number(input.value) || min;
          v = btn.getAttribute("data-qty") === "inc" ? v + 1 : v - 1;
          v = Math.max(min, Math.min(max, v));
          input.value = String(v);
          input.dispatchEvent(new Event("change", { bubbles: true }));
        });
      });
    },

    /* ——— Reveal ——— */
    initReveal() {
      const nodes = this.qsa(".nf-reveal:not(.is-visible)");
      if (!nodes.length) return;
      if (this.prefersReducedMotion() || !("IntersectionObserver" in global)) {
        nodes.forEach((n) => n.classList.add("is-visible"));
        return;
      }
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -8px 0px" }
      );
      nodes.forEach((n) => {
        const r = n.getBoundingClientRect();
        const vh = global.innerHeight || document.documentElement.clientHeight;
        // Mark already-on-screen nodes immediately (avoids blank product grids)
        if (r.top < vh && r.bottom > 0 && r.height > 0) {
          n.classList.add("is-visible");
        } else {
          io.observe(n);
        }
      });
    },

    /* ——— Gallery slider (docs / theme) ——— */
    initGallery(root) {
      const scope = root || document;
      this.qsa("[data-nf-gallery]", scope).forEach((gal) => {
        const stageImg = gal.querySelector("[data-nf-gallery-stage] img");
        const thumbs = this.qsa(".nf-gallery__thumb", gal);
        const counter = gal.querySelector(".nf-gallery__counter");
        let index = 0;
        const setIndex = (i) => {
          if (!thumbs.length) return;
          index = (i + thumbs.length) % thumbs.length;
          thumbs.forEach((t, ti) => {
            t.classList.toggle("is-active", ti === index);
            t.setAttribute("aria-current", ti === index ? "true" : "false");
          });
          const src = thumbs[index].querySelector("img");
          if (stageImg && src) {
            stageImg.src = src.src;
            stageImg.alt = src.alt || "";
          }
          if (counter) counter.textContent = index + 1 + " / " + thumbs.length;
        };
        thumbs.forEach((t, i) => t.addEventListener("click", () => setIndex(i)));
        const prev = gal.querySelector(".nf-gallery__nav--prev");
        const next = gal.querySelector(".nf-gallery__nav--next");
        if (prev) prev.addEventListener("click", () => setIndex(index - 1));
        if (next) next.addEventListener("click", () => setIndex(index + 1));
        setIndex(0);

        gal.addEventListener("click", (e) => {
          const item = e.target.closest(".nf-gallery__item, [data-nf-gallery-stage]");
          if (!item) return;
          const lb = document.querySelector("#nfLightbox");
          const img = item.querySelector("img") || stageImg;
          if (!lb || !img) return;
          const lbImg = lb.querySelector("img");
          if (lbImg) {
            lbImg.src = img.currentSrc || img.src;
            lbImg.alt = img.alt || "";
          }
          this.open(lb);
        });
      });
    },

    init(root) {
      this.initTabs(root);
      this.initAccordion(root);
      this.initToggles(root);
      this.initDropdowns(root);
      this.initOverlays();
      this.initPressGroups(root);
      this.initQty(root);
      this.initReveal();
      this.initGallery(root);
      return this;
    },
  };

  global.NordicForm = NF;
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => NF.init());
  } else {
    NF.init();
  }
})(typeof window !== "undefined" ? window : globalThis);
