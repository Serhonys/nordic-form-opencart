/**
 * NORDIC FORM store state — cart / wishlist / compare / locale / settings
 * Demo-only; Stage 5 will persist theme settings server-side.
 */
(function (global) {
  "use strict";

  const KEYS = {
    cart: "nf_proto_cart_v1",
    wish: "nf_proto_wish_v1",
    compare: "nf_proto_compare_v1",
    settings: "nf_proto_header_settings_v1",
    locale: "nf_proto_locale_v1",
    cookie: "nf_proto_cookie_ok",
    account: "nf_proto_account_v1",
  };

  const DEFAULT_SETTINGS = {
    coreScheme: "ecommerce",
    shellStyle: "full",
    navBarMode: "bottom-row",
    topStyle: "light",
    showTopCity: true,
    showTopLinks: true,
    showTopPromo: false,
    showTopPhone: true,
    showTopHours: true,
    showTopSocials: true,
    showTopLocale: true,
    brandName: "NORDIC FORM",
    tagline: "ARCHITECTURAL STUDIO",
    accentColor: "#111111",
    cartStyle: "drawer",
    accountStyle: "modal",
    searchStyle: "pill",
    showTagline: false,
    showCatalogBtn: true,
    showSearch: true,
    showMainContacts: false,
    showAccount: true,
    showCompare: true,
    showWishlist: true,
    showCartTotal: true,
    showVatToggle: false,
    showSaleBadge: true,
    megaMenuVariant: "06",
    menuRowGap: "16",
    menuShowCounters: true,
    mobileHeaderStyle: "compact-56",
    showMobileTabBar: true,
    phone: "+7 (495) 120-44-80",
    hours: "10:00–21:00",
    citiesCsv: "Moscow, Saint Petersburg, Kazan, Yekaterinburg",
    promoText: "FREE DELIVERY FROM 50 000 ₽ · CODE NORDIC10",
    socials: [
      { code: "TG", name: "Telegram", active: true, url: "https://t.me/nordicform" },
      { code: "WA", name: "WhatsApp", active: true, url: "https://wa.me/74951204480" },
      { code: "YT", name: "YouTube", active: true, url: "https://youtube.com/@nordicform" },
      { code: "PI", name: "Pinterest", active: true, url: "https://pinterest.com/nordicform" },
    ],
    /* PDP UI */
    galleryMode: "grid",
    uiRadius: "14",
    uiBorder: "hairline",
    showDiscount: true,
    showUrgency: true,
    showShippingBar: true,
    showOneClick: true,
    showInstallment: true,
    showBlueprint: true,
    cardDensity: "expanded",
    freeShippingThreshold: 50000,
    installmentParts: 4,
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

  const rates = { RUB: 1, USD: 0.011, EUR: 0.01 };
  const symbols = { RUB: "₽", USD: "$", EUR: "€" };

  const NFStore = {
    settings: Object.assign({}, DEFAULT_SETTINGS, read(KEYS.settings, {})),
    locale: Object.assign({ city: "Moscow", currency: "RUB", lang: "EN", vatIncluded: true }, read(KEYS.locale, {})),
    cart: read(KEYS.cart, []),
    wishlist: read(KEYS.wish, []),
    compare: read(KEYS.compare, []),
    account: read(KEYS.account, { loggedIn: false, name: "", email: "" }),

    saveSettings() {
      write(KEYS.settings, this.settings);
      this.applyThemeTokens();
      global.dispatchEvent(new CustomEvent("nf:settings"));
    },
    saveLocale() {
      write(KEYS.locale, this.locale);
      global.dispatchEvent(new CustomEvent("nf:locale"));
    },
    saveCart() {
      write(KEYS.cart, this.cart);
      global.dispatchEvent(new CustomEvent("nf:cart"));
    },
    saveWish() {
      write(KEYS.wish, this.wishlist);
      global.dispatchEvent(new CustomEvent("nf:wish"));
    },
    saveCompare() {
      write(KEYS.compare, this.compare);
      global.dispatchEvent(new CustomEvent("nf:compare"));
    },
    saveAccount() {
      write(KEYS.account, this.account);
      global.dispatchEvent(new CustomEvent("nf:account"));
    },

    applyThemeTokens() {
      const root = document.documentElement;
      const accentMap = {
        "#111111": "ink",
        "#16A34A": "forest",
        "#16a34a": "forest",
        "#DC2626": "crimson",
        "#dc2626": "crimson",
        "#2563EB": "azure",
        "#2563eb": "azure",
      };
      const a = accentMap[this.settings.accentColor] || "ink";
      root.setAttribute("data-nf-accent", a);
      root.setAttribute("data-nf-radius", String(this.settings.uiRadius || "14"));
      root.setAttribute("data-nf-border", this.settings.uiBorder || "hairline");
      root.setAttribute("data-nf-menu-gap", String(this.settings.menuRowGap || "16"));
      root.setAttribute("data-nf-density", this.settings.cardDensity || "expanded");
      if (global.NordicForm) {
        NordicForm.setAccent(a);
        NordicForm.setRadius(this.settings.uiRadius || "14");
        NordicForm.setBorderStyle(this.settings.uiBorder || "hairline");
      }
    },

    formatMoney(amountRub) {
      const cur = this.locale.currency || "RUB";
      const v = Math.round(Number(amountRub) * (rates[cur] || 1));
      const sym = symbols[cur] || "₽";
      const formatted = v.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
      return cur === "RUB" ? `${formatted} ${sym}` : `${sym}${formatted}`;
    },

    cartCount() {
      return this.cart.reduce((n, l) => n + (l.qty || 1), 0);
    },
    cartSubtotal() {
      return this.cart.reduce((n, l) => n + (l.price || 0) * (l.qty || 1), 0);
    },
    cartPromo() {
      const code = (this.cart._promo || "").toUpperCase();
      if (code === "NORDIC10") return 0.1;
      if (code === "AERO15") return 0.15;
      return 0;
    },
    cartTotal() {
      const sub = this.cartSubtotal();
      return Math.round(sub * (1 - this.cartPromo()));
    },

    addToCart(line) {
      const id = line.id || `${line.productId}-${JSON.stringify(line.options || {})}`;
      const existing = this.cart.find((l) => l.id === id);
      if (existing) existing.qty += line.qty || 1;
      else this.cart.push(Object.assign({ id, qty: 1 }, line));
      this.saveCart();
      if (global.NordicForm) NordicForm.toast("Added to cart", { variant: "success" });
      return id;
    },
    updateQty(id, qty) {
      const line = this.cart.find((l) => l.id === id);
      if (!line) return;
      line.qty = Math.max(1, qty);
      this.saveCart();
    },
    removeFromCart(id) {
      this.cart = this.cart.filter((l) => l.id !== id);
      this.saveCart();
    },
    setPromo(code) {
      this.cart._promo = code;
      write(KEYS.cart, this.cart);
      global.dispatchEvent(new CustomEvent("nf:cart"));
    },
    clearCart() {
      this.cart = [];
      this.saveCart();
    },

    toggleWish(productId) {
      const i = this.wishlist.indexOf(productId);
      if (i >= 0) this.wishlist.splice(i, 1);
      else this.wishlist.push(productId);
      this.saveWish();
      return this.wishlist.includes(productId);
    },
    isWished(productId) {
      return this.wishlist.includes(productId);
    },
    toggleCompare(productId) {
      const i = this.compare.indexOf(productId);
      if (i >= 0) this.compare.splice(i, 1);
      else {
        if (this.compare.length >= 4) {
          if (global.NordicForm) NordicForm.toast("Compare limit is 4", { variant: "danger" });
          return false;
        }
        this.compare.push(productId);
      }
      this.saveCompare();
      return this.compare.includes(productId);
    },

    cookieOk() {
      return localStorage.getItem(KEYS.cookie) === "1";
    },
    acceptCookie() {
      localStorage.setItem(KEYS.cookie, "1");
      global.dispatchEvent(new CustomEvent("nf:cookie"));
    },

    login(name, email) {
      this.account = { loggedIn: true, name: name || "Alex Nordic", email: email || "alex@nordic.form" };
      this.saveAccount();
    },
    logout() {
      this.account = { loggedIn: false, name: "", email: "" };
      this.saveAccount();
    },

    productUnitPrice(product, selection) {
      if (!product) return 0;
      let unit = product.price;
      const opts = product.options || {};
      const sel = selection || {};
      Object.keys(opts).forEach((key) => {
        const group = opts[key];
        if (!group || !group.values) return;
        if (group.type === "checkbox") {
          (sel[key] || []).forEach((vid) => {
            const v = group.values.find((x) => x.id === vid);
            if (v) unit += v.delta || 0;
          });
        } else {
          const vid = sel[key];
          const v = group.values.find((x) => x.id === vid);
          if (v) unit += v.delta || 0;
        }
      });
      return unit;
    },

    productOldUnitPrice(product, selection) {
      if (!product || !product.oldPrice) return null;
      const delta = this.productUnitPrice(product, selection) - product.price;
      return product.oldPrice + delta;
    },

    path: {
      /** Relative path helpers from pages/*.html */
      base: ".",
      to(page) {
        return `${page}`;
      },
      product(slug) {
        return `product.html?id=${encodeURIComponent(slug)}`;
      },
      category(slug) {
        return `category.html?cat=${encodeURIComponent(slug || "")}`;
      },
      manufacturer(slug) {
        return `manufacturer.html?m=${encodeURIComponent(slug || "")}`;
      },
      info(slug) {
        return `information.html?page=${encodeURIComponent(slug || "about")}`;
      },
      blog(slug) {
        return slug ? `blog-article.html?id=${encodeURIComponent(slug)}` : "blog.html";
      },
      asset(rel) {
        return `../${rel}`;
      },
      ds(rel) {
        return `../../design-system/${rel}`;
      },
    },

    DEFAULT_SETTINGS,
  };

  global.NFStore = NFStore;
})(typeof window !== "undefined" ? window : globalThis);
