/**
 * NORDIC FORM Theme Architects — split-screen studio (server draft/publish).
 * Boot: #nf-draft-boot, #nf-config-boot, #nf-arch-boot
 */
(function () {
  'use strict';

  var bootEl = document.getElementById('nf-arch-boot');
  if (!bootEl) return;

  var boot = {};
  try { boot = JSON.parse(bootEl.textContent || '{}'); } catch (e) { boot = {}; }

  var draft = {};
  var published = {};
  try { draft = JSON.parse((document.getElementById('nf-draft-boot') || {}).textContent || '{}'); } catch (e1) { draft = {}; }
  try { published = JSON.parse((document.getElementById('nf-config-boot') || {}).textContent || '{}'); } catch (e2) { published = {}; }

  var baseline = JSON.parse(JSON.stringify(published && Object.keys(published).length ? published : draft));
  var section = 'global';
  var viewport = 'desktop';
  var previewKey = 'home';
  var saveTimer = null;
  var dirty = false;

  var fieldsHost = document.getElementById('nf-arch-fields');
  var jsonWrap = document.getElementById('nf-arch-json-wrap');
  var jsonEl = document.getElementById('nf-arch-json');
  var statusEl = document.getElementById('nf-arch-status');
  var dirtyBadge = document.getElementById('nf-arch-dirty');
  var diffCount = document.getElementById('nf-arch-diff');
  var frameShell = document.getElementById('nf-arch-frame-shell');
  var previewFrame = document.getElementById('nf-arch-preview-frame');
  var pageSelect = document.getElementById('nf-arch-page-select');

  var FIELD_MAP = {
    global: [
      ['brandName', 'Brand name', 'text'],
      ['tagline', 'Tagline', 'text'],
      ['showTagline', 'Show tagline', 'bool'],
      ['accent', 'Accent (D6)', 'enum', ['#111111', '#16A34A', '#DC2626', '#2563EB']],
      ['radius', 'UI radius', 'enum', ['0', '8', '14']],
      ['borderStyle', 'Border style', 'enum', ['air', 'hairline', 'contrast']],
      ['density', 'Density', 'enum', ['expanded', 'compact']],
      ['canvasColor', 'Canvas color', 'text'],
      ['inkColor', 'Ink color', 'text']
    ],
    header: [
      ['scheme', 'Core scheme', 'enum', ['classic', 'center', 'compact', 'ecommerce', 'gallery', 'compact-strip']],
      ['shell', 'Shell', 'enum', ['full', 'capsule']],
      ['navBar', 'Nav bar mode', 'enum', ['bottom', 'inline', 'hidden', 'bottom-row']],
      ['cartStyle', 'Cart style', 'enum', ['dropdown', 'drawer', 'modal']],
      ['accountStyle', 'Account style', 'enum', ['dropdown', 'drawer', 'modal']],
      ['searchStyle', 'Search style', 'enum', ['pill', 'line']],
      ['topStyle', 'Top bar', 'enum', ['light', 'dark', 'hidden']],
      ['mega', 'Mega variant', 'enum', ['01', '02', '03', '04', '05', '06', '07', '08']],
      ['menuGap', 'Menu row gap', 'enum', ['12', '16', '20']],
      ['menuShowCounters', 'Menu counters', 'bool'],
      ['mobileHeaderStyle', 'Mobile header', 'enum', ['compact-56', 'search-bar-96']],
      ['showMobileTabbar', 'Mobile tab bar', 'bool'],
      ['showCatalogBtn', 'Show catalog btn', 'bool'],
      ['showSearch', 'Show search', 'bool'],
      ['showAccount', 'Show account', 'bool'],
      ['showCompare', 'Show compare', 'bool'],
      ['showWishlist', 'Show wishlist', 'bool'],
      ['showCartTotal', 'Show cart total', 'bool'],
      ['showSaleBadge', 'Show sale badge', 'bool'],
      ['showTopCity', 'Top: city', 'bool'],
      ['showTopLinks', 'Top: links', 'bool'],
      ['showTopPromo', 'Top: promo', 'bool'],
      ['showTopPhone', 'Top: phone', 'bool'],
      ['showTopHours', 'Top: hours', 'bool'],
      ['showTopSocials', 'Top: socials', 'bool'],
      ['showTopLocale', 'Top: locale', 'bool'],
      ['promoText', 'Promo text', 'text'],
      ['phone', 'Phone', 'text'],
      ['hours', 'Hours', 'text'],
      ['city', 'City', 'text'],
      ['citiesCsv', 'Cities CSV', 'text'],
      ['socialsJson', 'Socials JSON array', 'textarea']
    ],
    product: [
      ['galleryMode', 'Gallery mode', 'enum', ['grid', 'slider-left', 'slider-bottom']],
      ['density', 'Card density', 'enum', ['expanded', 'compact']],
      ['showDiscount', 'Show discount', 'bool'],
      ['showUrgency', 'Show urgency', 'bool'],
      ['showShippingBar', 'Show shipping bar', 'bool'],
      ['oneclick', 'One-click', 'bool'],
      ['showInstallment', 'Show installment', 'bool'],
      ['showBlueprint', 'Show blueprint', 'bool'],
      ['installmentParts', 'Installment parts', 'number'],
      ['freeShippingThreshold', 'Free ship threshold', 'number'],
      ['quickview', 'Quick view', 'bool']
    ],
    catalog: [
      ['productLimit', 'Product limit', 'number'],
      ['showCompareOnCard', 'Compare on card', 'bool'],
      ['showQuickAdd', 'Quick add on card', 'bool'],
      ['emptyTitle', 'Empty title', 'text'],
      ['emptyBody', 'Empty body', 'text']
    ],
    footer: [
      ['newsletter', 'Newsletter', 'bool'],
      ['subscribeLabel', 'Subscribe label', 'text'],
      ['columnsJson', 'Footer columns JSON', 'textarea']
    ],
    checkout: [
      ['layout', 'Checkout layout', 'enum', ['steps', 'accordion']],
      ['showSummaryAside', 'Summary aside', 'bool'],
      ['labelGuest', 'Label: guest', 'text'],
      ['labelLogin', 'Label: login/register', 'text'],
      ['labelBilling', 'Label: billing', 'text'],
      ['labelShipping', 'Label: shipping', 'text'],
      ['labelShippingMethod', 'Label: shipping method', 'text'],
      ['labelPayment', 'Label: payment', 'text'],
      ['labelConfirm', 'Label: confirm', 'text'],
      ['confirmHelp', 'Confirm help text', 'text']
    ]
  };

  var SECTION_PREVIEW = {
    global: 'home',
    header: 'home',
    product: 'product',
    catalog: 'category',
    footer: 'home',
    checkout: 'checkout',
    json: 'home'
  };

  function ensureSection(id) {
    if (!draft[id] || typeof draft[id] !== 'object') draft[id] = {};
  }

  function stable(obj) {
    return JSON.stringify(obj || {}, Object.keys(obj || {}).sort());
  }

  function countDiff(a, b) {
    var sa = JSON.stringify(a || {});
    var sb = JSON.stringify(b || {});
    if (sa === sb) return 0;
    var n = 0;
    try {
      var ja = typeof a === 'object' ? a : {};
      var jb = typeof b === 'object' ? b : {};
      var keys = {};
      Object.keys(ja).forEach(function (k) { keys[k] = 1; });
      Object.keys(jb).forEach(function (k) { keys[k] = 1; });
      Object.keys(keys).forEach(function (k) {
        if (JSON.stringify(ja[k]) !== JSON.stringify(jb[k])) n++;
      });
    } catch (e) {
      n = 1;
    }
    return n || 1;
  }

  function markDirtyUI() {
    dirty = stable(draft) !== stable(baseline);
    if (dirtyBadge) dirtyBadge.hidden = !dirty;
    if (diffCount) diffCount.textContent = String(countDiff(draft, baseline));
  }

  function previewUrl(key) {
    var pages = boot.pages || {};
    var path = pages[key] || pages.home || (boot.storeUrl || '/');
    var sep = path.indexOf('?') >= 0 ? '&' : '?';
    var token = boot.previewToken || '';
    var url = path;
    if (token) {
      url += sep + 'nf_preview=' + encodeURIComponent(token);
    }
    url += (url.indexOf('?') >= 0 ? '&' : '?') + '_=' + Date.now();
    return url;
  }

  function refreshPreview(forceReload) {
    if (frameShell) frameShell.setAttribute('data-vp', viewport);
    document.querySelectorAll('#nf-architects-studio [data-vp-btn]').forEach(function (btn) {
      btn.classList.toggle('is-on', btn.getAttribute('data-vp-btn') === viewport);
    });
    if (pageSelect && pageSelect.value !== previewKey) {
      pageSelect.value = previewKey;
    }
    if (previewFrame && forceReload) {
      previewFrame.src = previewUrl(previewKey);
    }
  }

  function renderArch() {
    ensureSection(section);
    if (section === 'json') {
      if (fieldsHost) fieldsHost.style.display = 'none';
      if (jsonWrap) jsonWrap.style.display = 'block';
      if (jsonEl) jsonEl.value = JSON.stringify(draft, null, 2);
      return;
    }
    if (jsonWrap) jsonWrap.style.display = 'none';
    if (fieldsHost) fieldsHost.style.display = 'grid';
    if (!fieldsHost) return;
    fieldsHost.innerHTML = '';
    (FIELD_MAP[section] || []).forEach(function (row) {
      var key = row[0], label = row[1], type = row[2], opts = row[3] || [];
      var wrap = document.createElement('label');
      wrap.className = 'nf-field';
      var span = document.createElement('span');
      span.textContent = label;
      wrap.appendChild(span);
      var input;
      var cur = draft[section][key];
      if (key === 'socialsJson' && draft[section].socials) {
        cur = draft[section].socials;
      }
      if (key === 'columnsJson' && draft[section].columns) {
        cur = draft[section].columns;
      }
      if (type === 'bool') {
        input = document.createElement('select');
        input.innerHTML = '<option value="1">On</option><option value="0">Off</option>';
        input.value = cur ? '1' : '0';
      } else if (type === 'enum') {
        input = document.createElement('select');
        opts.forEach(function (o) {
          var op = document.createElement('option');
          op.value = o;
          op.textContent = o;
          if (String(cur) === String(o)) op.selected = true;
          input.appendChild(op);
        });
        if (cur == null && opts[0]) input.value = opts[0];
      } else if (type === 'textarea') {
        input = document.createElement('textarea');
        input.rows = 4;
        if (typeof cur === 'object') input.value = JSON.stringify(cur, null, 2);
        else input.value = cur != null ? cur : '';
      } else {
        input = document.createElement('input');
        input.type = type === 'number' ? 'number' : 'text';
        input.value = cur != null ? cur : '';
      }
      input.dataset.key = key;
      input.addEventListener('change', function () {
        applyField(key, type, input.value);
        markDirtyUI();
        scheduleSoftSave();
      });
      input.addEventListener('input', function () {
        if (type === 'text' || type === 'number' || type === 'textarea') {
          applyField(key, type, input.value);
          markDirtyUI();
          scheduleSoftSave();
        }
      });
      wrap.appendChild(input);
      fieldsHost.appendChild(wrap);
    });
    if (!(FIELD_MAP[section] || []).length) {
      fieldsHost.innerHTML = '<p class="nf-arch__help">No fields — use JSON tab.</p>';
    }
  }

  function applyField(key, type, v) {
    ensureSection(section);
    if (type === 'bool') draft[section][key] = v === '1';
    else if (type === 'number') draft[section][key] = parseInt(v, 10) || 0;
    else if (type === 'textarea' && (key === 'socialsJson' || key === 'columnsJson')) {
      try {
        var parsed = JSON.parse(v);
        if (key === 'socialsJson') draft[section].socials = parsed;
        if (key === 'columnsJson') draft[section].columns = parsed;
        draft[section][key] = v;
      } catch (e) {
        draft[section][key] = v;
      }
    } else draft[section][key] = v;
  }

  function postJson(url, body, cb) {
    var xhr = new XMLHttpRequest();
    xhr.open('POST', url, true);
    xhr.setRequestHeader('Content-Type', 'application/json');
    xhr.onload = function () {
      var json = {};
      try { json = JSON.parse(xhr.responseText); } catch (e) {}
      cb(json);
    };
    xhr.onerror = function () { cb({ error: 'Network error' }); };
    xhr.send(JSON.stringify(body));
  }

  function syncJsonTab() {
    if (section === 'json' && jsonEl) {
      try { draft = JSON.parse(jsonEl.value); } catch (e) { return false; }
    }
    return true;
  }

  function scheduleSoftSave() {
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      softSaveDraft(true);
    }, 900);
  }

  function softSaveDraft(reloadPreview) {
    if (!syncJsonTab()) {
      if (statusEl) statusEl.textContent = 'Invalid JSON';
      return;
    }
    draft.status = 'draft';
    postJson(boot.saveDraftUrl, draft, function (json) {
      if (json.success) {
        if (statusEl) {
          statusEl.textContent = (boot.i18n && boot.i18n.draftStatus ? boot.i18n.draftStatus : 'Draft') + ' · ' + (json.updatedAt || '');
        }
        markDirtyUI();
        if (reloadPreview) refreshPreview(true);
      } else if (statusEl) {
        statusEl.textContent = json.error || 'Error';
      }
    });
  }

  function saveDraftClick() {
    if (!syncJsonTab()) {
      if (statusEl) statusEl.textContent = 'Invalid JSON';
      return;
    }
    softSaveDraft(true);
  }

  function publishClick() {
    if (!syncJsonTab()) {
      if (statusEl) statusEl.textContent = 'Invalid JSON';
      return;
    }
    draft.status = 'published';
    postJson(boot.publishUrl, draft, function (json) {
      if (json.success) {
        baseline = JSON.parse(JSON.stringify(draft));
        markDirtyUI();
        if (statusEl) {
          statusEl.textContent = (boot.i18n && boot.i18n.publishedStatus ? boot.i18n.publishedStatus : 'Published') + ' · ' + (json.updatedAt || '');
        }
        refreshPreview(true);
      } else if (statusEl) {
        statusEl.textContent = json.error || 'Error';
      }
    });
  }

  document.querySelectorAll('#nf-architects-studio [data-nf-arch]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('#nf-architects-studio [data-nf-arch]').forEach(function (b) {
        b.classList.remove('is-on');
      });
      btn.classList.add('is-on');
      if (section === 'json' && jsonEl) {
        try { draft = JSON.parse(jsonEl.value); } catch (e) {}
      }
      section = btn.getAttribute('data-nf-arch');
      previewKey = SECTION_PREVIEW[section] || 'home';
      renderArch();
      markDirtyUI();
      refreshPreview(true);
    });
  });

  document.querySelectorAll('#nf-architects-studio [data-vp-btn]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      viewport = btn.getAttribute('data-vp-btn');
      refreshPreview(false);
    });
  });

  if (pageSelect) {
    pageSelect.addEventListener('change', function () {
      previewKey = pageSelect.value;
      refreshPreview(true);
    });
  }

  var draftBtn = document.getElementById('nf-arch-draft');
  var publishBtn = document.getElementById('nf-arch-publish');
  if (draftBtn) draftBtn.addEventListener('click', saveDraftClick);
  if (publishBtn) publishBtn.addEventListener('click', publishClick);

  if (jsonEl) {
    jsonEl.addEventListener('change', function () {
      markDirtyUI();
      scheduleSoftSave();
    });
  }

  renderArch();
  markDirtyUI();
  refreshPreview(true);
})();
