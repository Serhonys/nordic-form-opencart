(function () {
  var body = document.body;
  if (!body || !body.classList.contains('nf-body')) return;

  function toast(msg, bad) {
    var wrap = document.getElementById('nf-toasts');
    if (!wrap) return;
    var el = document.createElement('div');
    el.className = 'nf-toast';
    el.innerHTML = '<span class="nf-dot" style="background:' + (bad ? '#DC2626' : '#16A34A') + '"></span><span></span>';
    el.lastChild.textContent = msg;
    wrap.appendChild(el);
    setTimeout(function () { el.remove(); }, 2600);
  }
  window.nfToast = toast;

  function qs(s, r) { return (r || document).querySelector(s); }
  function qsa(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  var mega = qs('#nf-mega');
  function toggleMega(force) {
    if (!mega) return;
    var open = typeof force === 'boolean' ? force : !mega.classList.contains('is-open');
    mega.classList.toggle('is-open', open);
    // Match Stage 6 prototype: closed mega uses [hidden]; CSS also keys off :not([hidden]).
    if (open) mega.removeAttribute('hidden');
    else mega.setAttribute('hidden', '');
  }
  qsa('[data-nf-catalog]').forEach(function (b) {
    b.addEventListener('click', function () { toggleMega(); });
  });
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-nf-close-mega]')) toggleMega(false);
    if (e.target.closest('[data-nf-alpha]')) {
      var ltr = e.target.closest('[data-nf-alpha]').getAttribute('data-nf-alpha');
      qsa('[data-nf-alpha]').forEach(function (b) { b.classList.toggle('is-on', b.getAttribute('data-nf-alpha') === ltr); });
      qsa('[data-alpha-row]').forEach(function (row) {
        row.style.display = (ltr === '*' || row.getAttribute('data-alpha-row') === ltr) ? '' : 'none';
      });
    }
    if (e.target.closest('[data-room]')) {
      var room = e.target.closest('[data-room]').getAttribute('data-room');
      qsa('[data-room]').forEach(function (b) { b.classList.toggle('is-on', b.getAttribute('data-room') === room); });
      qsa('[data-room-pane]').forEach(function (p) { p.style.display = p.getAttribute('data-room-pane') === room ? '' : 'none'; });
    }
  });

  var mob = qs('#nf-mob');
  qsa('[data-nf-mob]').forEach(function (b) { b.addEventListener('click', function () { if (mob) mob.classList.add('is-open'); }); });
  if (mob) mob.addEventListener('click', function (e) { if (e.target === mob || e.target.closest('[data-nf-mob-close]')) mob.classList.remove('is-open'); });

  var cartStyle = body.getAttribute('data-cart-style') || 'dropdown';
  var cart = qs('#cart');
  if (cart && cartStyle !== 'dropdown') {
    cart.addEventListener('click', function (e) {
      var btn = e.target.closest('#cart > button');
      if (!btn) return;
      e.preventDefault();
      e.stopPropagation();
      var panel = qs('#nf-cart-drawer');
      var host = qs('#nf-cart-drawer-body');
      if (host) host.innerHTML = cart.querySelector('ul') ? cart.querySelector('ul').innerHTML : '';
      if (panel) panel.classList.add('is-open');
    });
  }
  qsa('#nf-cart-drawer, #nf-oneclick, #nf-quick, #nf-callback').forEach(function (el) {
    el.addEventListener('click', function (e) {
      if (e.target === el || e.target.closest('[data-nf-close]')) el.classList.remove('is-open');
    });
  });

  document.addEventListener('click', function (e) {
    var qv = e.target.closest('[data-nf-quick]');
    if (qv && window.jQuery) {
      e.preventDefault();
      jQuery.getJSON('index.php?route=extension/module/nordic_quickview&product_id=' + qv.getAttribute('data-nf-quick'), function (json) {
        var box = qs('#nf-quick');
        var bodyEl = qs('#nf-quick-body');
        if (!box || !bodyEl || !json) return;
        if (json.error) { toast(json.error, true); return; }
        var i18n = window.NF_I18N || {};
        var qvOpts = i18n.qv_has_options || 'This product has options — open the product page.';
        var qvAdd = i18n.qv_add || 'Add to cart';
        bodyEl.innerHTML = '<a href="' + json.href + '"><img src="' + json.thumb + '" alt="" style="width:100%;border-radius:12px;aspect-ratio:4/3;object-fit:cover"></a><h3 class="nf-display" style="margin:10px 0 4px">' + json.name + '</h3><div class="nf-price">' + (json.special || json.price) + '</div><p style="color:#737373;font-size:12px">' + (json.model || '') + '</p>' + (json.has_options ? '<p style="font-size:12px">' + qvOpts + '</p>' : '<button type="button" class="nf-btn nf-btn-accent nf-btn-block" id="nf-qv-add">' + qvAdd + '</button>');
        box.classList.add('is-open');
        var add = qs('#nf-qv-add');
        if (add) add.onclick = function () { cartAdd(json.product_id, json.minimum || 1); box.classList.remove('is-open'); };
      });
    }
    if (e.target.closest('[data-nf-oneclick]')) {
      var m = qs('#nf-oneclick');
      var pid = e.target.closest('[data-nf-oneclick]').getAttribute('data-nf-oneclick');
      if (m) { m.setAttribute('data-pid', pid); m.classList.add('is-open'); }
    }
  });

  var ocForm = qs('#nf-oneclick-form');
  if (ocForm) ocForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var pid = qs('#nf-oneclick').getAttribute('data-pid') || (qs('input[name="product_id"]') || {}).value || '';
    var phone = ocForm.querySelector('input[name="phone"]').value;
    jQuery.post('index.php?route=extension/module/nordic_oneclick/submit', { product_id: pid, phone: phone, name: (ocForm.querySelector('[name=name]') || {}).value || '' }, function (json) {
      if (json && json.success) { toast(json.success); qs('#nf-oneclick').classList.remove('is-open'); ocForm.reset(); }
      else toast((json && json.error) || 'Не удалось отправить', true);
    }, 'json');
  });

  var cb = qs('#nf-callback-form');
  if (cb) cb.addEventListener('submit', function (e) {
    e.preventDefault();
    jQuery.post('index.php?route=extension/module/nordic_callback/submit', jQuery(cb).serialize(), function (json) {
      if (json && json.success) { toast(json.success); qs('#nf-callback').classList.remove('is-open'); cb.reset(); }
      else toast((json && json.error) || 'Ошибка', true);
    }, 'json');
  });
  qsa('[data-nf-callback]').forEach(function (b) { b.addEventListener('click', function () { var m = qs('#nf-callback'); if (m) m.classList.add('is-open'); }); });

  function cartAdd(id, qty) {
    if (window.cart && cart.add) window.cart.add(id, qty);
  }

  var search = qs('#search input[name="search"]');
  if (search && body.getAttribute('data-livesearch') === '1') {
    var box = document.createElement('div');
    box.className = 'nf-suggest';
    box.style.display = 'none';
    qs('#search').appendChild(box);
    var timer;
    search.addEventListener('input', function () {
      clearTimeout(timer);
      var q = search.value.trim();
      if (q.length < 2) { box.style.display = 'none'; return; }
      timer = setTimeout(function () {
        jQuery.getJSON('index.php?route=extension/module/nordic_livesearch&q=' + encodeURIComponent(q), function (json) {
          var items = (json && json.products) || [];
          if (!items.length) { box.style.display = 'none'; return; }
          box.innerHTML = items.map(function (p) {
            return '<a href="' + p.href + '"><img src="' + p.thumb + '" alt=""><span><b>' + p.name + '</b><div class="nf-mono" style="font-size:11px">' + p.price + '</div></span></a>';
          }).join('');
          box.style.display = 'block';
        });
      }, 220);
    });
    document.addEventListener('click', function (e) { if (!e.target.closest('#search')) box.style.display = 'none'; });
  }

  qsa('[data-nf-tab]').forEach(function (b) {
    b.addEventListener('click', function () {
      var id = b.getAttribute('data-nf-tab');
      qsa('[data-nf-tab]').forEach(function (x) { x.classList.toggle('is-on', x === b); });
      qsa('[data-nf-pane]').forEach(function (p) { p.style.display = p.getAttribute('data-nf-pane') === id ? '' : 'none'; });
    });
  });
  qsa('[data-nf-thumb]').forEach(function (b) {
    b.addEventListener('click', function () {
      var img = qs('#nf-main-img');
      if (img) { img.src = b.getAttribute('data-nf-thumb'); }
      qsa('[data-nf-thumb]').forEach(function (x) { x.classList.toggle('is-on', x === b); });
    });
  });

  var cookie = qs('#nf-cookie');
  if (cookie && !localStorage.getItem('nf_cookie_ok')) cookie.style.display = 'flex';
  else if (cookie) cookie.style.display = 'none';
  var cok = qs('[data-nf-cookie]');
  if (cok) cok.addEventListener('click', function () { localStorage.setItem('nf_cookie_ok', '1'); if (cookie) cookie.style.display = 'none'; });

  qsa('#grid-view, #list-view, [data-view]').forEach(function (b) {
    b.addEventListener('click', function () {
      var grid = qs('#nf-product-grid') || qs('#nf-index-grid');
      if (!grid) return;
      var list = b.id === 'list-view' || b.getAttribute('data-view') === 'list';
      grid.classList.toggle('is-list', list);
      qsa('#grid-view, #list-view, [data-view]').forEach(function (x) {
        x.classList.toggle('is-active', x === b);
      });
    });
  });

  qsa('[data-nf-open-filters]').forEach(function (b) {
    b.addEventListener('click', function () {
      var panel = qs('[data-nf-filters-panel]');
      if (panel) panel.classList.toggle('is-open-mobile');
    });
  });

  function applyCatalogFilters() {
    var stockOnly = qs('[data-nf-filter-stock]');
    var saleOnly = qs('[data-nf-filter-special]');
    var wantStock = stockOnly && stockOnly.checked;
    var wantSale = saleOnly && saleOnly.checked;
    qsa('.nf-product-slot, #nf-product-grid > .nf-product').forEach(function (slot) {
      var isSale = slot.classList.contains('is-sale') || !!slot.querySelector('.nf-product__badge, .nf-badge');
      var hide = (wantSale && !isSale);
      slot.style.display = hide ? 'none' : '';
    });
  }
  qsa('[data-nf-filter-stock], [data-nf-filter-special]').forEach(function (el) {
    el.addEventListener('change', applyCatalogFilters);
  });

  qsa('[data-nf-search-toggle]').forEach(function (b) {
    b.addEventListener('click', function () { body.classList.toggle('nf-mobile-search'); var s = qs('#search input[name="search"]'); if (s) s.focus(); });
  });

  // Architects draft preview banner (token URL only; no shared CSS change)
  if (body.getAttribute('data-nf-preview') === '1') {
    var bar = document.createElement('div');
    bar.setAttribute('role', 'status');
    bar.textContent = 'NORDIC FORM · draft preview';
    bar.style.cssText = 'position:fixed;z-index:99999;top:0;left:0;right:0;padding:6px 12px;background:#111;color:#fff;font:600 11px/1.3 ui-monospace,monospace;letter-spacing:.06em;text-align:center;pointer-events:none';
    body.appendChild(bar);
    body.style.paddingTop = '28px';
    var tokenMatch = /(?:\?|&)nf_preview=([^&]+)/.exec(location.search);
    if (tokenMatch) {
      var tok = decodeURIComponent(tokenMatch[1]);
      document.addEventListener('click', function (ev) {
        var a = ev.target.closest ? ev.target.closest('a[href]') : null;
        if (!a) return;
        var href = a.getAttribute('href');
        if (!href || href.charAt(0) === '#' || href.indexOf('javascript:') === 0) return;
        if (href.indexOf('nf_preview=') !== -1) return;
        try {
          var u = new URL(href, location.href);
          if (u.origin !== location.origin) return;
          u.searchParams.set('nf_preview', tok);
          a.setAttribute('href', u.pathname + u.search + u.hash);
        } catch (e) {}
      }, true);
    }
  }

  window.nfAfterCart = function () {
    toast('Добавлено в корзину');
    var style = body.getAttribute('data-cart-style') || 'dropdown';
    if (style === 'dropdown') return;
    var panel = qs('#nf-cart-drawer');
    var host = qs('#nf-cart-drawer-body');
    var ul = qs('#cart > ul');
    if (host && ul) host.innerHTML = ul.innerHTML;
    if (panel) panel.classList.add('is-open');
  };
  if (window.cart && window.cart.add && !window.cart.__nf) {
    var origAdd = window.cart.add;
    window.cart.add = function (product_id, quantity) {
      origAdd(product_id, quantity);
      setTimeout(function () { if (window.nfAfterCart) window.nfAfterCart(); }, 450);
    };
    window.cart.__nf = true;
  }
})();
