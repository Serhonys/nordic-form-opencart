/**
 * NORDIC FORM theme config — nested schema defaults + flatten for Stage 4 store
 */
(function (global) {
  "use strict";

  const SECTIONS = [
    { id: "global", label: "Global design", preview: "home.html" },
    { id: "header", label: "Header Architect", preview: "home.html" },
    { id: "product", label: "Product Architect", preview: "product.html?id=aero-04" },
    { id: "catalog", label: "Catalog Architect", preview: "category.html" },
    { id: "footer", label: "Footer Architect", preview: "home.html#nf-footer" },
    { id: "checkout", label: "Checkout Architect", preview: "checkout.html" },
  ];

  const DEFAULT_DOCUMENT = {
    schemaVersion: 1,
    storeId: 0,
    languageId: 1,
    status: "draft",
    updatedAt: null,
    global: {
      brandName: "NORDIC FORM",
      tagline: "ARCHITECTURAL STUDIO",
      showTagline: false,
      accentColor: "#111111",
      fontSans: "Inter",
      fontDisplay: "Plus Jakarta Sans",
      fontMono: "JetBrains Mono",
      uiRadius: "14",
      uiBorder: "hairline",
      shadowLevel: "soft",
      density: "expanded",
      motion: "full",
      iconStyle: "line",
      canvasColor: "#FAFAFA",
      inkColor: "#111111",
    },
    header: {
      coreScheme: "ecommerce",
      shellStyle: "full",
      navBarMode: "bottom-row",
      cartStyle: "drawer",
      accountStyle: "modal",
      searchStyle: "pill",
      topStyle: "light",
      showTopCity: true,
      showTopLinks: true,
      showTopPromo: false,
      showTopPhone: true,
      showTopHours: true,
      showTopSocials: true,
      showTopLocale: true,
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
        { code: "IG", name: "Instagram", active: false, url: "https://instagram.com/nordicform" },
        { code: "YT", name: "YouTube", active: true, url: "https://youtube.com/@nordicform" },
        { code: "VK", name: "VK", active: false, url: "https://vk.com/nordicform" },
        { code: "PI", name: "Pinterest", active: true, url: "https://pinterest.com/nordicform" },
      ],
    },
    product: {
      galleryMode: "grid",
      cardDensity: "expanded",
      showDiscount: true,
      showUrgency: true,
      showShippingBar: true,
      showOneClick: true,
      showInstallment: true,
      showBlueprint: true,
      installmentParts: 4,
      freeShippingThreshold: 50000,
      blueprintDefaultUnit: "cm",
      stickyBuy: true,
      showMobileBuyBar: true,
      relatedTitle: "Complete the set",
    },
    catalog: {
      defaultView: "grid",
      defaultSort: "default",
      defaultLimit: 12,
      filtersPosition: "side",
      showFilterStock: true,
      showFilterPrice: true,
      showFilterMaterials: true,
      columnsDesktop: 4,
      showQuickAdd: true,
      showCompareOnCard: true,
      emptyTitle: "No products",
      emptyBody: "Try clearing filters.",
    },
    footer: {
      showSubscribe: true,
      subscribeLabel: "Subscribe",
      showSocials: true,
      showPaymentIcons: false,
      columns: 4,
      showBrandBlock: true,
      bottomBar: true,
      legalLinks: true,
    },
    checkout: {
      layout: "accordion",
      showOrderSummarySticky: true,
      showCouponField: true,
      showGuestOption: true,
      confirmButtonLabel: "Confirm order",
      showTrustNote: true,
      trustNote: "Demo checkout — no real payment. Server cart/tax engines unchanged.",
    },
  };

  const PRESETS = [
    {
      id: "japandi-default",
      name: "Japandi default",
      desc: "Ink accent, hairline, ecommerce header, drawer cart",
      apply: (doc) => deepMerge(clone(DEFAULT_DOCUMENT), { global: { accentColor: "#111111", uiRadius: "14", uiBorder: "hairline" }, header: { coreScheme: "ecommerce", cartStyle: "drawer" } }),
    },
    {
      id: "gallery-capsule",
      name: "Gallery capsule",
      desc: "Centered logo, capsule shell, forest accent",
      apply: (doc) =>
        deepMerge(clone(doc), {
          global: { accentColor: "#16A34A", showTagline: true },
          header: { coreScheme: "gallery", shellStyle: "capsule", megaMenuVariant: "03", cartStyle: "modal" },
        }),
    },
    {
      id: "compact-mobile",
      name: "Compact mobile-first",
      desc: "Compact strip, search-bar-96, dense cards",
      apply: (doc) =>
        deepMerge(clone(doc), {
          global: { density: "compact", uiRadius: "8" },
          header: { coreScheme: "compact-strip", mobileHeaderStyle: "search-bar-96", showMobileTabBar: true },
          product: { cardDensity: "compact", galleryMode: "slider-bottom" },
          catalog: { defaultView: "list", filtersPosition: "drawer" },
        }),
    },
    {
      id: "sale-archive",
      name: "Sale / archive",
      desc: "Crimson accent, specials-forward catalog",
      apply: (doc) =>
        deepMerge(clone(doc), {
          global: { accentColor: "#DC2626" },
          header: { showSaleBadge: true, showTopPromo: true, megaMenuVariant: "06" },
          product: { showDiscount: true, showUrgency: true },
          catalog: { defaultSort: "price-asc", showFilterStock: true },
        }),
    },
  ];

  function clone(v) {
    return JSON.parse(JSON.stringify(v));
  }

  function deepMerge(a, b) {
    const out = clone(a);
    Object.keys(b || {}).forEach((k) => {
      if (b[k] && typeof b[k] === "object" && !Array.isArray(b[k])) out[k] = deepMerge(out[k] || {}, b[k]);
      else out[k] = clone(b[k]);
    });
    return out;
  }

  /** Nested document → flat keys understood by Stage 4 NFStore.settings */
  function flatten(doc) {
    const g = doc.global || {};
    const h = doc.header || {};
    const p = doc.product || {};
    const c = doc.catalog || {};
    const f = doc.footer || {};
    const ch = doc.checkout || {};
    return {
      brandName: g.brandName,
      tagline: g.tagline,
      showTagline: g.showTagline,
      accentColor: g.accentColor,
      uiRadius: g.uiRadius,
      uiBorder: g.uiBorder,
      shadowLevel: g.shadowLevel,
      density: g.density,
      motion: g.motion,
      iconStyle: g.iconStyle,
      canvasColor: g.canvasColor,
      inkColor: g.inkColor,
      fontSans: g.fontSans,
      fontDisplay: g.fontDisplay,
      fontMono: g.fontMono,

      coreScheme: h.coreScheme,
      shellStyle: h.shellStyle,
      navBarMode: h.navBarMode,
      cartStyle: h.cartStyle,
      accountStyle: h.accountStyle,
      searchStyle: h.searchStyle,
      topStyle: h.topStyle,
      showTopCity: h.showTopCity,
      showTopLinks: h.showTopLinks,
      showTopPromo: h.showTopPromo,
      showTopPhone: h.showTopPhone,
      showTopHours: h.showTopHours,
      showTopSocials: h.showTopSocials,
      showTopLocale: h.showTopLocale,
      showCatalogBtn: h.showCatalogBtn,
      showSearch: h.showSearch,
      showMainContacts: h.showMainContacts,
      showAccount: h.showAccount,
      showCompare: h.showCompare,
      showWishlist: h.showWishlist,
      showCartTotal: h.showCartTotal,
      showVatToggle: h.showVatToggle,
      showSaleBadge: h.showSaleBadge,
      megaMenuVariant: h.megaMenuVariant,
      menuRowGap: h.menuRowGap,
      menuShowCounters: h.menuShowCounters,
      mobileHeaderStyle: h.mobileHeaderStyle,
      showMobileTabBar: h.showMobileTabBar,
      phone: h.phone,
      hours: h.hours,
      citiesCsv: h.citiesCsv,
      promoText: h.promoText,
      socials: h.socials,

      galleryMode: p.galleryMode,
      cardDensity: p.cardDensity,
      showDiscount: p.showDiscount,
      showUrgency: p.showUrgency,
      showShippingBar: p.showShippingBar,
      showOneClick: p.showOneClick,
      showInstallment: p.showInstallment,
      showBlueprint: p.showBlueprint,
      installmentParts: p.installmentParts,
      freeShippingThreshold: p.freeShippingThreshold,
      blueprintDefaultUnit: p.blueprintDefaultUnit,
      stickyBuy: p.stickyBuy,
      showMobileBuyBar: p.showMobileBuyBar,
      relatedTitle: p.relatedTitle,

      catalogDefaultView: c.defaultView,
      catalogDefaultSort: c.defaultSort,
      catalogDefaultLimit: c.defaultLimit,
      catalogFiltersPosition: c.filtersPosition,
      catalogShowFilterStock: c.showFilterStock,
      catalogShowFilterPrice: c.showFilterPrice,
      catalogShowFilterMaterials: c.showFilterMaterials,
      catalogColumnsDesktop: c.columnsDesktop,
      catalogShowQuickAdd: c.showQuickAdd,
      catalogShowCompareOnCard: c.showCompareOnCard,
      catalogEmptyTitle: c.emptyTitle,
      catalogEmptyBody: c.emptyBody,

      footerShowSubscribe: f.showSubscribe,
      footerSubscribeLabel: f.subscribeLabel,
      footerShowSocials: f.showSocials,
      footerShowPaymentIcons: f.showPaymentIcons,
      footerColumns: f.columns,
      footerShowBrandBlock: f.showBrandBlock,
      footerBottomBar: f.bottomBar,
      footerLegalLinks: f.legalLinks,

      checkoutLayout: ch.layout,
      checkoutShowOrderSummarySticky: ch.showOrderSummarySticky,
      checkoutShowCouponField: ch.showCouponField,
      checkoutShowGuestOption: ch.showGuestOption,
      checkoutConfirmButtonLabel: ch.confirmButtonLabel,
      checkoutShowTrustNote: ch.showTrustNote,
      checkoutTrustNote: ch.trustNote,
    };
  }

  /** Build nested doc from flat Stage 4 settings (migration) */
  function fromFlat(flat) {
    const f = flat || {};
    const doc = clone(DEFAULT_DOCUMENT);
    const map = [
      ["global.brandName", "brandName"],
      ["global.tagline", "tagline"],
      ["global.showTagline", "showTagline"],
      ["global.accentColor", "accentColor"],
      ["global.uiRadius", "uiRadius"],
      ["global.uiBorder", "uiBorder"],
      ["header.coreScheme", "coreScheme"],
      ["header.shellStyle", "shellStyle"],
      ["header.navBarMode", "navBarMode"],
      ["header.cartStyle", "cartStyle"],
      ["header.accountStyle", "accountStyle"],
      ["header.searchStyle", "searchStyle"],
      ["header.topStyle", "topStyle"],
      ["header.showTopCity", "showTopCity"],
      ["header.showTopLinks", "showTopLinks"],
      ["header.showTopPromo", "showTopPromo"],
      ["header.showTopPhone", "showTopPhone"],
      ["header.showTopHours", "showTopHours"],
      ["header.showTopSocials", "showTopSocials"],
      ["header.showTopLocale", "showTopLocale"],
      ["header.showCatalogBtn", "showCatalogBtn"],
      ["header.showSearch", "showSearch"],
      ["header.showMainContacts", "showMainContacts"],
      ["header.showAccount", "showAccount"],
      ["header.showCompare", "showCompare"],
      ["header.showWishlist", "showWishlist"],
      ["header.showCartTotal", "showCartTotal"],
      ["header.showVatToggle", "showVatToggle"],
      ["header.showSaleBadge", "showSaleBadge"],
      ["header.megaMenuVariant", "megaMenuVariant"],
      ["header.menuRowGap", "menuRowGap"],
      ["header.menuShowCounters", "menuShowCounters"],
      ["header.mobileHeaderStyle", "mobileHeaderStyle"],
      ["header.showMobileTabBar", "showMobileTabBar"],
      ["header.phone", "phone"],
      ["header.hours", "hours"],
      ["header.citiesCsv", "citiesCsv"],
      ["header.promoText", "promoText"],
      ["header.socials", "socials"],
      ["product.galleryMode", "galleryMode"],
      ["product.cardDensity", "cardDensity"],
      ["product.showDiscount", "showDiscount"],
      ["product.showUrgency", "showUrgency"],
      ["product.showShippingBar", "showShippingBar"],
      ["product.showOneClick", "showOneClick"],
      ["product.showInstallment", "showInstallment"],
      ["product.showBlueprint", "showBlueprint"],
      ["product.installmentParts", "installmentParts"],
      ["product.freeShippingThreshold", "freeShippingThreshold"],
    ];
    map.forEach(([path, key]) => {
      if (f[key] === undefined) return;
      const [sec, field] = path.split(".");
      doc[sec][field] = clone(f[key]);
    });
    return doc;
  }

  function countDiff(sectionId, doc, base) {
    const a = (doc && doc[sectionId]) || {};
    const b = (base && base[sectionId]) || {};
    let n = 0;
    const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
    keys.forEach((k) => {
      if (JSON.stringify(a[k]) !== JSON.stringify(b[k])) n++;
    });
    return n;
  }

  function countAllDiff(doc, base) {
    return SECTIONS.reduce((n, s) => n + countDiff(s.id, doc, base), 0);
  }

  global.NFConfigSchema = {
    SECTIONS,
    DEFAULT_DOCUMENT,
    PRESETS,
    clone,
    deepMerge,
    flatten,
    fromFlat,
    countDiff,
    countAllDiff,
    createDocument(overrides) {
      const doc = deepMerge(DEFAULT_DOCUMENT, overrides || {});
      doc.updatedAt = new Date().toISOString();
      doc.status = "draft";
      return doc;
    },
  };
})(typeof window !== "undefined" ? window : globalThis);
