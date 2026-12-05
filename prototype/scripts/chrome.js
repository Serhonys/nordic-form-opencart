/**
 * NORDIC FORM chrome — header (Header Architect modes), footer, overlays, cookie, tabbar
 */
(function (global) {
  "use strict";

  function el(html) {
    const t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const NFChrome = {
    mount() {
      NFStore.applyThemeTokens();
      const headerHost = document.getElementById("nf-header");
      const footerHost = document.getElementById("nf-footer");
      const overlayHost = document.getElementById("nf-overlays");
      if (headerHost) headerHost.innerHTML = this.renderHeader();
      if (footerHost) footerHost.innerHTML = this.renderFooter();
      if (overlayHost) overlayHost.innerHTML = this.renderOverlays();
      this.bind();
      this.syncBadges();
      this.renderCookie();
      this.renderTabbar();
      if (global.NordicForm) NordicForm.init(document);
    },

    renderHeader() {
      const s = NFStore.settings;
      const loc = NFStore.locale;
      const cats = NFCatalog.categories;
      const accent = s.accentColor || "#111111";
      const topHidden = s.topStyle === "hidden";
      const topDark = s.topStyle === "dark";
      const cities = (s.citiesCsv || "").split(",").map((c) => c.trim()).filter(Boolean);
      const socials = (s.socials || []).filter((x) => x.active);

      const top = topHidden
        ? ""
        : `<div class="nf-top ${topDark ? "nf-top-dark" : ""}">
            <div class="nf-top-in">
              <div class="nf-cluster">
                ${s.showTopCity ? `<button type="button" class="nf-city" data-nf-city><i></i><span>${esc(loc.city)}</span></button>` : ""}
                ${s.showTopLinks ? `<a href="contact.html">Showrooms</a><a href="information.html?page=delivery">Delivery</a><a href="blog.html">Journal</a>` : ""}
              </div>
              ${s.showTopPromo ? `<div class="nf-mono" style="font-size:10px;letter-spacing:.06em">${esc(s.promoText)}</div>` : ""}
              <div class="nf-cluster">
                ${s.showTopPhone ? `<a href="tel:${esc(s.phone)}">${esc(s.phone)}</a>` : ""}
                ${s.showTopHours ? `<span>${esc(s.hours)}</span>` : ""}
                ${s.showTopSocials ? socials.map((x) => `<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.code)}</a>`).join("") : ""}
                ${
                  s.showTopLocale
                    ? `<button type="button" class="nf-locale-btn" data-nf-currency>${esc(loc.currency)}</button>
                       <button type="button" class="nf-locale-btn" data-nf-lang>${esc(loc.lang)}</button>`
                    : ""
                }
              </div>
            </div>
          </div>`;

      const logo = `<div class="nf-logo">
          <a href="home.html" class="nf-brand">${esc(s.brandName)}</a>
          ${s.showTagline ? `<span class="nf-tagline">${esc(s.tagline)}</span>` : ""}
        </div>`;

      const catalogBtn = s.showCatalogBtn
        ? `<button type="button" class="nf-catalog" data-nf-mega-open style="background:${esc(accent)}">Catalog</button>`
        : "";

      const search = s.showSearch
        ? `<div class="nf-search ${s.searchStyle === "line" ? "is-line" : ""}" data-nf-search>
            <div class="nf-search__field">
              <span class="nf-search__ico" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg></span>
              <input type="search" placeholder="Search catalog" aria-label="Search" data-nf-search-input />
            </div>
            <div class="nf-search__suggest" data-nf-suggest hidden></div>
          </div>`
        : "";

      const actions = `<div class="nf-actions">
          ${s.showMainContacts ? `<a class="nf-icon-btn" href="tel:${esc(s.phone)}">${esc(s.phone)}</a>` : ""}
          ${s.showAccount ? `<button type="button" class="nf-icon-btn" data-nf-account aria-label="Account">Account</button>` : ""}
          ${s.showCompare ? `<a class="nf-icon-btn" href="compare.html" aria-label="Compare">Cmp <span class="nf-badge" data-nf-compare-count hidden>0</span></a>` : ""}
          ${s.showWishlist ? `<a class="nf-icon-btn" href="wishlist.html" aria-label="Wishlist">♥ <span class="nf-badge nf-badge--danger" data-nf-wish-count hidden>0</span></a>` : ""}
          <button type="button" class="nf-icon-btn" data-nf-cart aria-label="Cart">
            Cart <span class="nf-badge" data-nf-cart-count>0</span>
            ${s.showCartTotal ? `<span class="nf-mono" data-nf-cart-total style="font-size:10px"></span>` : ""}
          </button>
          ${s.showVatToggle ? `<button type="button" class="nf-icon-btn" data-nf-vat>VAT</button>` : ""}
          <button type="button" class="nf-icon-btn nf-architect-btn" data-nf-open-architect title="Header Architect (demo)">⚙</button>
        </div>`;

      let core = "";
      if (s.coreScheme === "gallery") {
        core = `<div class="nf-header-in nf-header-gallery">
            <div class="nf-cluster">${catalogBtn}<a href="specials.html">Specials</a><a href="blog.html">Journal</a></div>
            ${logo}
            <div class="nf-cluster" style="justify-content:flex-end;flex:1">${search}${actions}</div>
          </div>`;
      } else if (s.coreScheme === "compact-strip") {
        core = `<div class="nf-header-in nf-header-compact">
            ${logo}${catalogBtn}
            <nav class="nf-inline-cats nf-no-scrollbar">${cats
              .slice(0, 5)
              .map((c) => `<a href="category.html?cat=${esc(c.slug)}">${esc(c.name)}</a>`)
              .join("")}</nav>
            ${search}${actions}
          </div>`;
      } else {
        core = `<div class="nf-header-in">
            ${logo}${catalogBtn}${search}${actions}
          </div>`;
      }

      const nav =
        s.navBarMode === "bottom-row"
          ? `<nav class="nf-nav"><div class="nf-nav-in nf-no-scrollbar">
              ${cats
                .map(
                  (c) =>
                    `<a href="category.html?cat=${esc(c.slug)}" class="${c.sale && s.showSaleBadge ? "is-sale" : ""}">${esc(c.name)}${
                      s.menuShowCounters ? ` <span class="nf-mono" style="opacity:.5">${c.count}</span>` : ""
                    }</a>`
                )
                .join("")}
            </div></nav>`
          : "";

      const mobileSearch =
        s.mobileHeaderStyle === "search-bar-96"
          ? `<div class="nf-mobile-search-row">${search}</div>`
          : "";

      return `<header class="nf-header ${s.shellStyle === "capsule" ? "is-capsule is-sticky" : "is-sticky"}" data-mobile-style="${esc(s.mobileHeaderStyle)}">
          <div class="nf-header-card">
            ${top}
            ${core}
            ${mobileSearch}
            ${nav}
            <div class="nf-mega" data-nf-mega data-variant="${esc(s.megaMenuVariant)}" hidden></div>
          </div>
        </header>`;
    },

    renderMega() {
      const s = NFStore.settings;
      const v = s.megaMenuVariant || "06";
      const cats = NFCatalog.categories;
      const mans = NFCatalog.manufacturers;
      const gap = s.menuRowGap || "16";
      let body = "";

      if (v === "01") {
        body = `<div class="nf-mega-in" style="--nf-gap:${gap}px"><div class="nf-stack-sm">${cats
          .map((c) => `<a class="nf-mitem" href="category.html?cat=${esc(c.slug)}">${esc(c.name)} <span class="nf-mono">${c.count}</span></a>`)
          .join("")}</div></div>`;
      } else if (v === "02") {
        const a = cats.slice(0, Math.ceil(cats.length / 2));
        const b = cats.slice(Math.ceil(cats.length / 2));
        body = `<div class="nf-mega-in nf-cols" style="--nf-gap:${gap}px">
          <div>${a.map((c) => `<a class="nf-mitem" href="category.html?cat=${esc(c.slug)}">${esc(c.name)}</a>`).join("")}</div>
          <div>${b.map((c) => `<a class="nf-mitem" href="category.html?cat=${esc(c.slug)}">${esc(c.name)}</a>`).join("")}
            <div class="nf-row-wrap" style="margin-top:12px">${["Oak", "Bouclé", "Sale"].map((t) => `<a class="nf-chip" href="search.html?q=${esc(t)}">${esc(t)}</a>`).join("")}</div>
          </div></div>`;
      } else if (v === "03") {
        body = `<div class="nf-mega-in nf-capsule-row" style="--nf-gap:${gap}px">${cats
          .map(
            (c) =>
              `<a class="nf-capsule-tile" href="category.html?cat=${esc(c.slug)}"><span class="nf-capsule-ph"></span><span>${esc(c.name)}</span></a>`
          )
          .join("")}</div>`;
      } else if (v === "04") {
        body = `<div class="nf-mega-line">${cats
          .flatMap((c) => c.children || [])
          .map((ch) => `<a href="category.html?cat=${esc(ch.slug)}">${esc(ch.name)}</a>`)
          .join("")}</div>`;
      } else if (v === "05") {
        const first = cats[0];
        body = `<div class="nf-mega-split">
          <div class="nf-mega-split__left">${cats
            .map((c, i) => `<button type="button" class="nf-mega-split__cat ${i === 0 ? "is-active" : ""}" data-split-cat="${esc(c.slug)}">${esc(c.name)}</button>`)
            .join("")}</div>
          <div class="nf-mega-split__right" data-split-panel>
            ${(first.children || []).map((ch) => `<a href="category.html?cat=${esc(ch.slug)}">${esc(ch.name)}</a>`).join("") || `<a href="category.html?cat=${esc(first.slug)}">View all</a>`}
          </div>
        </div>`;
      } else if (v === "07") {
        const rooms = ["Living", "Dining", "Bedroom", "Study"];
        body = `<div class="nf-mega-in">
          <div class="nf-row-wrap" data-nf-press-group>${rooms
            .map((r, i) => `<button type="button" class="nf-chip ${i === 0 ? "is-active" : ""}" data-room="${esc(r)}">${esc(r)}</button>`)
            .join("")}</div>
          <div class="nf-cols nf-cols-3" style="margin-top:16px" data-room-panel>
            ${cats.slice(0, 3).map((c) => `<a class="nf-mitem" href="category.html?cat=${esc(c.slug)}">${esc(c.name)}</a>`).join("")}
          </div>
        </div>`;
      } else if (v === "08") {
        const letters = ["All", "A", "H", "L", "N", "O", "S"];
        body = `<div class="nf-mega-in">
          <div class="nf-row-wrap">${letters
            .map((l) => `<button type="button" class="nf-pill" data-alpha="${esc(l)}">${esc(l)}</button>`)
            .join("")}</div>
          <div class="nf-cols nf-cols-4" style="margin-top:16px" data-alpha-panel>
            ${mans.map((m) => `<a class="nf-mitem" href="manufacturer.html?m=${esc(m.slug)}">${esc(m.name)}</a>`).join("")}
          </div>
        </div>`;
      } else {
        /* 06 default matrix */
        body = `<div class="nf-mega-in">
          <div class="nf-mega-head"><span>CATALOG</span><a href="category.html">View all</a></div>
          <div class="nf-cols nf-cols-4" style="gap:${gap}px">
            ${cats
              .map(
                (c) => `<div>
                  <div class="nf-col-title"><a href="category.html?cat=${esc(c.slug)}">${esc(c.name)}</a></div>
                  ${(c.children || [])
                    .map((ch) => `<a class="nf-mitem" href="category.html?cat=${esc(ch.slug)}">${esc(ch.name)}${s.menuShowCounters ? ` · ${ch.count}` : ""}</a>`)
                    .join("") || `<a class="nf-mitem" href="category.html?cat=${esc(c.slug)}">Shop</a>`}
                </div>`
              )
              .join("")}
          </div>
          <div class="nf-brand-strip">${mans
            .map((m) => `<a href="manufacturer.html?m=${esc(m.slug)}">${esc(m.name)}</a>`)
            .join("")}</div>
        </div>`;
      }

      return body;
    },

    renderFooter() {
      const s = NFStore.settings;
      const socials = (s.socials || []).filter((x) => x.active);
      const cols = Number(s.footerColumns) === 3 ? 3 : 4;
      const brand = s.footerShowBrandBlock === false
        ? ""
        : `<div>
            <div class="nf-brand">${esc(s.brandName)}</div>
            <p class="nf-tagline" style="margin-top:8px">${esc(s.tagline)}</p>
            <p class="nf-lede" style="margin-top:12px;max-width:16rem">Architectural furniture. Demo HTML store.</p>
          </div>`;
      const catalogCol = `<div>
            <div class="nf-label">Catalog</div>
            <div class="nf-stack-sm" style="margin-top:10px">
              <a href="category.html">All products</a>
              <a href="specials.html">Specials</a>
              <a href="manufacturers.html">Manufacturers</a>
              <a href="compare.html">Compare</a>
            </div>
          </div>`;
      const accountCol = `<div>
            <div class="nf-label">Account</div>
            <div class="nf-stack-sm" style="margin-top:10px">
              <a href="login.html">Login</a>
              <a href="register.html">Register</a>
              <a href="account.html">Dashboard</a>
              <a href="order-list.html">Orders</a>
            </div>
          </div>`;
      const studioCol = `<div>
            <div class="nf-label">Studio</div>
            <div class="nf-stack-sm" style="margin-top:10px">
              <a href="contact.html">Contacts</a>
              <a href="information.html?page=about">About</a>
              <a href="information.html?page=delivery">Delivery</a>
              <a href="sitemap.html">Sitemap</a>
              <a href="blog.html">Journal</a>
            </div>
            ${
              s.footerShowSocials === false
                ? ""
                : `<div class="nf-cluster" style="margin-top:14px">${socials
                    .map((x) => `<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.code)}</a>`)
                    .join("")}</div>`
            }
            ${
              s.footerShowSubscribe === false
                ? ""
                : `<form class="nf-subscribe" data-nf-subscribe style="margin-top:16px">
              <label class="nf-field__label" for="nfSubEmail">${esc(s.footerSubscribeLabel || "Subscribe")}</label>
              <div class="nf-row">
                <input class="nf-input" id="nfSubEmail" type="email" placeholder="you@email.com" required />
                <button class="nf-btn nf-btn--accent" type="submit">OK</button>
              </div>
            </form>`
            }
            ${s.footerShowPaymentIcons ? `<div class="nf-label" style="margin-top:12px">Payments</div><div class="nf-mono" style="font-size:10px;margin-top:6px">VISA · MC · DEMO</div>` : ""}
          </div>`;
      const grid = [brand, catalogCol, accountCol, studioCol].filter(Boolean);
      const gridClass = cols === 3 ? "nf-footer-grid nf-footer-grid--3" : "nf-footer-grid";
      return `<footer class="nf-footer" id="nf-footer-root">
        <div class="nf-footer-in ${gridClass}">${grid.join("")}</div>
        ${
          s.footerBottomBar === false
            ? ""
            : `<div class="nf-footer-bottom">
          <span class="nf-mono" style="font-size:10px">© NORDIC FORM · demo</span>
          <div class="nf-cluster">
            ${s.footerLegalLinks === false ? "" : `<a href="information.html?page=privacy">Privacy</a><a href="information.html?page=terms">Terms</a>`}
            <a href="../admin/index.html">Architects</a>
          </div>
        </div>`
        }
      </footer>`;
    },

    renderOverlays() {
      const s = NFStore.settings;
      return `
        <div class="nf-overlay" id="nfOverlay"></div>
        <aside class="nf-drawer nf-drawer--right" id="nfCartDrawer" aria-hidden="true" data-overlay="#nfOverlay">
          <div class="nf-drawer__header"><h3 class="nf-title">Cart</h3><button type="button" class="nf-icon-btn" data-nf-close="#nfCartDrawer">×</button></div>
          <div class="nf-drawer__body" data-nf-cart-body></div>
          <div class="nf-drawer__footer" data-nf-cart-footer></div>
        </aside>
        <div class="nf-modal" id="nfCartModal" aria-hidden="true" data-overlay="#nfOverlay">
          <div class="nf-modal__header"><h3 class="nf-title">Cart</h3><button type="button" class="nf-icon-btn" data-nf-close="#nfCartModal">×</button></div>
          <div class="nf-modal__body" data-nf-cart-body></div>
          <div class="nf-modal__footer" data-nf-cart-footer></div>
        </div>
        <div class="nf-dropdown nf-cart-dropdown" id="nfCartDropdown" data-nf-dropdown>
          <div class="nf-dropdown__menu" style="width:min(380px,86vw);right:0" data-nf-cart-body></div>
        </div>
        <div class="nf-modal" id="nfAccountModal" aria-hidden="true" data-overlay="#nfOverlay">
          <div class="nf-modal__header"><h3 class="nf-title">Account</h3><button type="button" class="nf-icon-btn" data-nf-close="#nfAccountModal">×</button></div>
          <div class="nf-modal__body" data-nf-account-body></div>
        </div>
        <aside class="nf-drawer nf-drawer--right" id="nfAccountDrawer" aria-hidden="true" data-overlay="#nfOverlay">
          <div class="nf-drawer__header"><h3 class="nf-title">Account</h3><button type="button" class="nf-icon-btn" data-nf-close="#nfAccountDrawer">×</button></div>
          <div class="nf-drawer__body" data-nf-account-body></div>
        </aside>
        <div class="nf-city-pop" id="nfCityPop" hidden>
          ${(NFStore.settings.citiesCsv || "")
            .split(",")
            .map((c) => c.trim())
            .filter(Boolean)
            .map((c) => `<button type="button" data-city="${esc(c)}">${esc(c)}</button>`)
            .join("")}
        </div>
        <div class="nf-cookie" id="nfCookie" hidden>
          <p>We use cookies for demo preferences (cart, architect settings). No tracking backend.</p>
          <button type="button" class="nf-btn nf-btn--accent nf-btn--sm" data-nf-cookie-ok>Accept</button>
        </div>
      `;
    },

    renderCookie() {
      const box = document.getElementById("nfCookie");
      if (!box) return;
      box.hidden = NFStore.cookieOk();
    },

    renderTabbar() {
      const existing = document.querySelector(".nf-tabbar");
      if (existing) existing.remove();
      if (!NFStore.settings.showMobileTabBar) return;
      const bar = el(`<nav class="nf-tabbar" aria-label="Mobile">
        <a href="home.html">Home</a>
        <button type="button" data-nf-mega-open>Catalog</button>
        <a href="wishlist.html">Wish</a>
        <button type="button" data-nf-cart>Cart</button>
        <button type="button" data-nf-account>Account</button>
      </nav>`);
      document.body.appendChild(bar);
    },

    cartHTML() {
      const lines = NFStore.cart;
      if (!lines.length) return `<p class="nf-lede">Cart is empty.</p>`;
      return `<div class="nf-stack">${lines
        .map(
          (l) => `<div class="nf-between" style="align-items:flex-start;gap:12px">
          <div>
            <div class="nf-product__name">${esc(l.name)}</div>
            <div class="nf-muted" style="font-size:12px">${esc(l.meta || l.sku || "")}</div>
            <div class="nf-qty" data-nf-qty data-min="1" style="margin-top:8px">
              <button type="button" data-qty="dec" data-line="${esc(l.id)}">−</button>
              <input value="${l.qty}" readonly />
              <button type="button" data-qty="inc" data-line="${esc(l.id)}">+</button>
            </div>
          </div>
          <div style="text-align:right">
            <div class="nf-mono" style="font-size:12px">${NFStore.formatMoney(l.price * l.qty)}</div>
            <button type="button" class="nf-btn nf-btn--quiet nf-btn--sm" data-remove-line="${esc(l.id)}">Remove</button>
          </div>
        </div>`
        )
        .join("")}
        <div class="nf-field"><label class="nf-field__label">Promo</label>
          <div class="nf-row"><input class="nf-input" data-promo-input placeholder="NORDIC10" value="${esc(NFStore.cart._promo || "")}" />
          <button type="button" class="nf-btn nf-btn--ghost" data-promo-apply>Apply</button></div>
        </div>
        <div class="nf-between"><span class="nf-muted">Subtotal</span><span class="nf-mono">${NFStore.formatMoney(NFStore.cartSubtotal())}</span></div>
        ${NFStore.cartPromo() ? `<div class="nf-between"><span class="nf-muted">Discount</span><span class="nf-mono">−${Math.round(NFStore.cartPromo() * 100)}%</span></div>` : ""}
        <div class="nf-between"><strong>Total</strong><strong class="nf-mono">${NFStore.formatMoney(NFStore.cartTotal())}</strong></div>
      </div>`;
    },

    cartFooterHTML() {
      return `<a class="nf-btn nf-btn--ghost" href="cart.html">Cart page</a>
        <a class="nf-btn nf-btn--accent" href="checkout.html">Checkout</a>`;
    },

    accountHTML() {
      if (NFStore.account.loggedIn) {
        return `<p class="nf-lede">Signed in as <strong>${esc(NFStore.account.name)}</strong></p>
          <div class="nf-stack-sm">
            <a class="nf-btn nf-btn--ghost nf-btn--block" href="account.html">Dashboard</a>
            <a class="nf-btn nf-btn--ghost nf-btn--block" href="order-list.html">Orders</a>
            <button type="button" class="nf-btn nf-btn--quiet nf-btn--block" data-nf-logout>Log out</button>
          </div>`;
      }
      return `<form class="nf-form" data-nf-login-form>
          <div class="nf-field"><label class="nf-field__label">Email</label><input class="nf-input" name="email" type="email" value="alex@nordic.form" required /></div>
          <div class="nf-field"><label class="nf-field__label">Password</label><input class="nf-input" name="password" type="password" value="demo" required /></div>
          <button class="nf-btn nf-btn--accent nf-btn--block" type="submit">Login</button>
          <a href="register.html">Create account</a>
        </form>`;
    },

    refreshCartBodies() {
      document.querySelectorAll("[data-nf-cart-body]").forEach((n) => {
        n.innerHTML = this.cartHTML();
      });
      document.querySelectorAll("[data-nf-cart-footer]").forEach((n) => {
        n.innerHTML = this.cartFooterHTML();
      });
      document.querySelectorAll("[data-nf-account-body]").forEach((n) => {
        n.innerHTML = this.accountHTML();
      });
      if (global.NordicForm) NordicForm.initQty(document);
    },

    syncBadges() {
      const cc = NFStore.cartCount();
      document.querySelectorAll("[data-nf-cart-count]").forEach((n) => {
        n.textContent = String(cc);
        n.hidden = cc === 0;
      });
      document.querySelectorAll("[data-nf-cart-total]").forEach((n) => {
        n.textContent = NFStore.formatMoney(NFStore.cartTotal());
      });
      const w = NFStore.wishlist.length;
      document.querySelectorAll("[data-nf-wish-count]").forEach((n) => {
        n.textContent = String(w);
        n.hidden = w === 0;
      });
      const c = NFStore.compare.length;
      document.querySelectorAll("[data-nf-compare-count]").forEach((n) => {
        n.textContent = String(c);
        n.hidden = c === 0;
      });
      this.refreshCartBodies();
    },

    closeCommerceOverlays() {
      ["#nfCartDrawer", "#nfCartModal", "#nfAccountDrawer", "#nfAccountModal"].forEach((sel) => {
        const el = document.querySelector(sel);
        if (el && el.classList.contains("is-open")) NordicForm.close(el);
      });
      const dd = document.getElementById("nfCartDropdown");
      if (dd) dd.classList.remove("is-open");
      const mega = document.querySelector("[data-nf-mega]");
      if (mega && !mega.hasAttribute("hidden")) {
        mega.setAttribute("hidden", "");
        mega.classList.remove("is-open");
      }
    },

    openCart() {
      this.closeCommerceOverlays();
      const style = NFStore.settings.cartStyle || "drawer";
      this.refreshCartBodies();
      if (style === "modal") NordicForm.open(document.getElementById("nfCartModal"));
      else if (style === "dropdown") {
        const dd = document.getElementById("nfCartDropdown");
        if (dd) dd.classList.add("is-open");
      } else NordicForm.open(document.getElementById("nfCartDrawer"));
    },

    openAccount() {
      this.closeCommerceOverlays();
      const style = NFStore.settings.accountStyle || "modal";
      this.refreshCartBodies();
      if (style === "drawer") NordicForm.open(document.getElementById("nfAccountDrawer"));
      else NordicForm.open(document.getElementById("nfAccountModal"));
    },

    openMega() {
      const mega = document.querySelector("[data-nf-mega]");
      if (!mega) return;
      const open = mega.hasAttribute("hidden");
      if (open) {
        mega.innerHTML = this.renderMega();
        mega.removeAttribute("hidden");
        mega.classList.add("is-open");
        this.bindMega(mega);
      } else {
        mega.setAttribute("hidden", "");
        mega.classList.remove("is-open");
      }
    },

    bindMega(mega) {
      mega.querySelectorAll("[data-split-cat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          mega.querySelectorAll("[data-split-cat]").forEach((b) => b.classList.toggle("is-active", b === btn));
          const cat = NFCatalog.categories.find((c) => c.slug === btn.getAttribute("data-split-cat"));
          const panel = mega.querySelector("[data-split-panel]");
          if (panel && cat) {
            panel.innerHTML = (cat.children || [])
              .map((ch) => `<a href="category.html?cat=${esc(ch.slug)}">${esc(ch.name)}</a>`)
              .join("") || `<a href="category.html?cat=${esc(cat.slug)}">View all</a>`;
          }
        });
      });
    },

    bind() {
      document.addEventListener("click", (e) => {
        if (e.target.closest("[data-nf-mega-open]")) {
          e.preventDefault();
          this.openMega();
        }
        if (e.target.closest("[data-nf-cart]")) {
          e.preventDefault();
          this.openCart();
        }
        if (e.target.closest("[data-nf-account]")) {
          e.preventDefault();
          this.openAccount();
        }
        if (e.target.closest("[data-nf-cookie-ok]")) {
          NFStore.acceptCookie();
          this.renderCookie();
        }
        if (e.target.closest("[data-nf-logout]")) {
          NFStore.logout();
          this.syncBadges();
          if (NordicForm) NordicForm.toast("Logged out");
        }
        const rem = e.target.closest("[data-remove-line]");
        if (rem) {
          NFStore.removeFromCart(rem.getAttribute("data-remove-line"));
        }
        const qtyBtn = e.target.closest("[data-qty][data-line]");
        if (qtyBtn) {
          const id = qtyBtn.getAttribute("data-line");
          const line = NFStore.cart.find((l) => l.id === id);
          if (line) {
            const next = qtyBtn.getAttribute("data-qty") === "inc" ? line.qty + 1 : line.qty - 1;
            if (next < 1) NFStore.removeFromCart(id);
            else NFStore.updateQty(id, next);
          }
        }
        if (e.target.closest("[data-promo-apply]")) {
          const input = document.querySelector("[data-promo-input]");
          NFStore.setPromo(input ? input.value : "");
          if (NordicForm) NordicForm.toast("Promo applied");
        }
        const cityBtn = e.target.closest("[data-nf-city]");
        if (cityBtn) {
          const pop = document.getElementById("nfCityPop");
          if (pop) pop.hidden = !pop.hidden;
        }
        const cityPick = e.target.closest("[data-city]");
        if (cityPick) {
          NFStore.locale.city = cityPick.getAttribute("data-city");
          NFStore.saveLocale();
          this.mount();
        }
        if (e.target.closest("[data-nf-currency]")) {
          const order = ["RUB", "USD", "EUR"];
          const i = order.indexOf(NFStore.locale.currency);
          NFStore.locale.currency = order[(i + 1) % order.length];
          NFStore.saveLocale();
          this.mount();
          location.reload();
        }
        if (e.target.closest("[data-nf-lang]")) {
          NFStore.locale.lang = NFStore.locale.lang === "EN" ? "RU" : "EN";
          NFStore.saveLocale();
          this.mount();
        }
        if (e.target.closest("[data-nf-vat]")) {
          NFStore.locale.vatIncluded = !NFStore.locale.vatIncluded;
          NFStore.saveLocale();
          if (NordicForm) NordicForm.toast(NFStore.locale.vatIncluded ? "VAT included (demo)" : "VAT excluded (demo)");
        }
        if (e.target.closest("[data-nf-open-architect]")) {
          location.href = "architect.html";
        }
      });

      document.addEventListener("input", (e) => {
        if (!e.target.matches("[data-nf-search-input]")) return;
        const q = e.target.value;
        const box = document.querySelector("[data-nf-suggest]");
        if (!box) return;
        const hits = NFCatalog.search(q).slice(0, 6);
        if (!q || !hits.length) {
          box.hidden = true;
          box.innerHTML = "";
          return;
        }
        box.hidden = false;
        box.innerHTML = hits
          .map(
            (p) => `<a href="product.html?id=${esc(p.id)}">
              <img src="${esc(p.images[0].src)}" alt="" width="42" height="42" />
              <span><strong>${esc(p.name)}</strong><br/><span class="nf-mono" style="font-size:11px">${NFStore.formatMoney(p.price)}</span>
              ${p.stock ? "" : '<span class="nf-muted"> · pre-order</span>'}</span></a>`
          )
          .join("");
      });

      document.addEventListener("submit", (e) => {
        if (e.target.matches("[data-nf-login-form]")) {
          e.preventDefault();
          const fd = new FormData(e.target);
          NFStore.login("Alex Nordic", fd.get("email"));
          this.syncBadges();
          NordicForm.close(document.getElementById("nfAccountModal"));
          NordicForm.close(document.getElementById("nfAccountDrawer"));
          NordicForm.toast("Welcome back", { variant: "success" });
        }
        if (e.target.matches("[data-nf-subscribe]")) {
          e.preventDefault();
          NordicForm.toast("Subscribed (demo)", { variant: "success" });
          e.target.reset();
        }
      });

      ["nf:cart", "nf:wish", "nf:compare", "nf:account"].forEach((ev) => {
        global.addEventListener(ev, () => this.syncBadges());
      });

      document.addEventListener("keydown", (e) => {
        if (e.key !== "Escape") return;
        const mega = document.querySelector("[data-nf-mega]");
        if (mega && !mega.hasAttribute("hidden")) {
          mega.setAttribute("hidden", "");
          mega.classList.remove("is-open");
        }
        const city = document.getElementById("nfCityPop");
        if (city) city.hidden = true;
      });
    },
  };

  global.NFChrome = NFChrome;

  document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("nf-header")) NFChrome.mount();
  });
})(typeof window !== "undefined" ? window : globalThis);
