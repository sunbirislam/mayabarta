/* =========================================================
   মায়াবার্তা — ওয়েবসাইটের লজিক
   সাধারণত এই ফাইল বদলানোর দরকার নেই।
   • দাম, প্যাকেজ, FAQ, রিভিউ → js/data.js
   • বাটন, ফর্ম ও অন্যান্য লেখা (বাংলা/English) → js/i18n.js
   ========================================================= */
(function () {
  "use strict";

  var D = window.MAYABARTA, UI = window.MAYABARTA_UI;
  if (!D || !UI) { console.error("js/data.js বা js/i18n.js লোড হয়নি।"); return; }
  var C = D.config;

  /* ---------- ছোট সহায়ক ---------- */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var BN = "০১২৩৪৫৬৭৮৯";
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function toBn(s) { return String(s).replace(/\d/g, function (d) { return BN[d]; }); }
  function toEn(s) { return String(s).replace(/[০-৯]/g, function (d) { return BN.indexOf(d); }); }
  function group(n) { // বাংলাদেশি কমা (১,২৫,০০০)
    var s = String(Math.round(n));
    if (s.length <= 3) return s;
    return s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + s.slice(-3);
  }
  function byId(id) { return D.packages.filter(function (p) { return p.id === id; })[0]; }
  function waLink(text) {
    var base = "https://wa.me/" + C.whatsappNumber;
    return text ? base + "?text=" + encodeURIComponent(text) : base;
  }

  /* ---------- ভাষা ---------- */
  var LANG = "bn";
  function isEn() { return LANG === "en"; }
  function t(key, vars) {
    var s = (UI[LANG] && UI[LANG][key]);
    if (s == null) s = UI.bn[key];
    if (s == null) s = key;
    if (vars) s = s.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; });
    return s;
  }
  // data.js থেকে বর্তমান ভাষার লেখা (ইংরেজি না থাকলে বাংলা)
  function L(obj, key) {
    if (isEn()) { var v = obj[key + "_en"]; if (v != null && v !== "" && !(Array.isArray(v) && !v.length)) return v; }
    return obj[key];
  }
  function useBnDigits() { return !isEn() && C.useBengaliDigits; }
  function num(n) { return useBnDigits() ? toBn(n) : String(n); }
  function pad2(i) { return num(String(i).padStart(2, "0")); }
  function money(n) { var g = group(n); return "৳" + (useBnDigits() ? toBn(g) : g); }
  function priceLabel(p) { return p.price == null ? (L(p, "priceText") || "") : money(p.price); }
  function priceLabelMsg(p) { return p.price == null ? (p.priceText || "") : moneyMsg(p.price); }
  function moneyMsg(n) { var g = group(n); return "৳" + (C.useBengaliDigits ? toBn(g) : g); } // WhatsApp মেসেজ সবসময় বাংলায়
  function minDays() { return typeof C.minDeliveryDays === "number" ? C.minDeliveryDays : 5; }
  function days(str) { return String(str == null ? "" : str).replace(/\{days\}/g, num(minDays())); }

  var toastTimer;
  function toast(msg) {
    var el = $("#toast");
    el.textContent = msg;
    el.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("is-show"); }, 3600);
  }

  var CLOSE_ICON = '<svg class="ico" aria-hidden="true"><use href="#i-close"/></svg>';
  var ARROW_ICON = '<svg class="ico" aria-hidden="true"><use href="#i-arrow"/></svg>';
  var PAUSE_ICON = '<svg class="ico ico--fill" aria-hidden="true" viewBox="0 0 24 24"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
  var PLAY_ICON = '<svg class="ico ico--fill" aria-hidden="true" viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg>';

  /* ---------- অবস্থা ---------- */
  var state = { selectedId: null };

  /* =========================================================
     স্থির লেখায় ভাষা বসানো (index.html-এর data-i18n)
     ========================================================= */
  function applyStatic() {
    $$("[data-i18n]").forEach(function (el) {
      if (el.dataset.i18nBn == null) el.dataset.i18nBn = el.innerHTML;
      var en = UI.en[el.getAttribute("data-i18n")];
      el.innerHTML = (isEn() && en != null) ? en : el.dataset.i18nBn;
    });
    $$("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var a = pair.split(":"), attr = a[0].trim(), key = a[1].trim(), store = "i18nOrig" + attr.replace(/-/g, "");
        if (el.dataset[store] == null) el.dataset[store] = el.getAttribute(attr) || "";
        var en = UI.en[key];
        el.setAttribute(attr, (isEn() && en != null) ? en : el.dataset[store]);
      });
    });
    $$("[data-num]").forEach(function (el) { el.textContent = pad2(el.getAttribute("data-num")); });

    document.documentElement.lang = isEn() ? "en" : "bn";
    if (UI.en["meta.title"]) {
      if (!document.documentElement.dataset.titleBn) document.documentElement.dataset.titleBn = document.title;
      document.title = isEn() ? UI.en["meta.title"] : document.documentElement.dataset.titleBn;
    }
    var md = $("#metaDesc");
    if (md) {
      if (!md.dataset.bn) md.dataset.bn = md.getAttribute("content");
      md.setAttribute("content", isEn() ? UI.en["meta.desc"] : md.dataset.bn);
    }
    // নেভ টগলের লেবেল
    var nt = $(".nav-toggle");
    nt.setAttribute("aria-label", t($("#site-nav").classList.contains("is-open") ? "nav.close" : "nav.open"));
    // স্লাইডার
    $("#reviewSlider").setAttribute("aria-label", t("rev.region"));
    $("#revPrev").setAttribute("aria-label", t("rev.prev"));
    $("#revNext").setAttribute("aria-label", t("rev.next"));
    // ভাষার বাটন
    $$(".lang__btn").forEach(function (b) {
      var on = b.getAttribute("data-lang") === LANG;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    // WhatsApp নম্বর, প্যাকেজ নোট
    $$("[data-wa]").forEach(function (a) { if (!a.dataset.keep) a.href = waLink(); });
    $$("[data-wa-number]").forEach(function (a) { a.href = waLink(); a.textContent = C.displayNumber; });
    $$("[data-wa-number-text]").forEach(function (s) { s.textContent = C.displayNumber; });
    $("#packageNote").innerHTML = esc(L(C, "priceNote")) + " " + esc(L(C, "imageNote"));
  }

  /* =========================================================
     সার্ভিস
     ========================================================= */
  function renderServices() {
    $("#servicesGrid").innerHTML = D.services.map(function (s, i) {
      var title = L(s, "title");
      var action;
      if (s.packageIds && s.packageIds.length) {
        action = '<button class="link-btn" type="button" data-svc="' + i + '">' + esc(t("svc.details")) + ' ' + ARROW_ICON + '</button>';
      } else {
        var msg = "মায়াবার্তা-তে জানতে চাই: " + s.title;
        action = '<a class="link-btn" href="' + esc(waLink(msg)) + '" target="_blank" rel="noopener" title="' + esc(t("svc.inquiryTitle")) + '">' + esc(t("svc.details")) + ' ' + ARROW_ICON + '</a>';
      }
      return '<article class="svc reveal">' +
        '<div class="svc__photo photo-grain"><span class="svc__no">' + pad2(i + 1) + '</span>' +
        '<img src="' + esc(s.image) + '" alt="' + esc(L(s, "alt") || title) + '" loading="lazy" width="400" height="300"></div>' +
        '<div class="svc__body"><h3>' + esc(title) + '</h3><p>' + esc(L(s, "description")) + '</p>' + action + '</div></article>';
    }).join("");
  }

  function highlightPackages(ids) {
    var first = null;
    $$(".pkg").forEach(function (c) {
      c.classList.remove("is-highlight");
      if (ids.indexOf(c.getAttribute("data-id")) > -1) {
        void c.offsetWidth;
        c.classList.add("is-highlight");
        if (!first) first = c;
      }
    });
    (first || $("#packages")).scrollIntoView({ behavior: "smooth", block: first ? "center" : "start" });
  }

  /* =========================================================
     প্যাকেজ কার্ড
     ========================================================= */
  function renderPackages() {
    $("#packageGrid").innerHTML = D.packages.map(function (p, i) {
      var name = L(p, "name"), badge = L(p, "badge"), pnote = L(p, "priceNote");
      return '<article class="pkg reveal" data-id="' + esc(p.id) + '">' +
        '<span class="pkg__no">' + esc(t("pkg.num", { n: pad2(i + 1) })) + '</span>' +
        (badge ? '<span class="pkg__badge">' + esc(badge) + '</span>' : '') +
        '<span class="pkg__seal" aria-hidden="true"><svg width="38" height="38"><use href="#seal"/></svg><svg class="ico"><use href="#i-check"/></svg></span>' +
        '<button class="pkg__photo photo-grain" type="button" data-action="details" aria-label="' + esc(t("pkg.detailsAria", { name: name })) + '">' +
          '<img src="' + esc(p.image) + '" alt="' + esc(L(p, "alt") || name) + '" loading="lazy" width="600" height="600"></button>' +
        '<div class="pkg__body">' +
          '<h3>' + esc(name) + '</h3>' +
          '<p class="pkg__tagline">' + esc(L(p, "tagline")) + '</p>' +
          '<ul class="pkg__list" aria-label="' + esc(t("pkg.includesAria")) + '">' + L(p, "includes").map(function (x) { return '<li>' + esc(x) + '</li>'; }).join("") + '</ul>' +
          '<div class="pkg__price"><span class="pkg__plabel">' + esc(t("pkg.price")) + '</span><span class="pkg__amount' + (p.price == null ? ' pkg__amount--text' : '') + '">' + esc(priceLabel(p)) + '</span>' + (pnote ? '<span class="pkg__pnote">' + esc(pnote) + '</span>' : '') + '</div>' +
          '<button class="link-btn pkg__more" type="button" data-action="details">' + esc(t("pkg.details")) + ' ' + ARROW_ICON + '</button>' +
          '<div class="pkg__actions">' +
            '<button class="btn btn--ghost btn--sm pkg__select" type="button" data-action="select" aria-pressed="false">' + esc(t("pkg.select")) + '</button>' +
            '<button class="btn btn--primary btn--sm" type="button" data-action="order">' + esc(t("pkg.order")) + '</button>' +
          '</div>' +
        '</div></article>';
    }).join("");

    $("#footerPackages").innerHTML = D.packages.map(function (p) {
      return '<li><a href="#packages" data-open="' + esc(p.id) + '">' + esc(L(p, "name")) + '</a></li>';
    }).join("");
  }

  /* ---------- প্যাকেজ নির্বাচন ---------- */
  function toggleSelect(id) {
    state.selectedId = state.selectedId === id ? null : id;
    syncSelection();
    if (state.selectedId) toast(t("toast.selected", { name: L(byId(id), "name") }));
  }

  function syncSelection() {
    var id = state.selectedId;
    $$(".pkg").forEach(function (c) {
      var on = c.getAttribute("data-id") === id;
      c.classList.toggle("is-selected", on);
      var b = $(".pkg__select", c);
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.textContent = t(on ? "pkg.selected" : "pkg.select");
    });
    var bar = $("#selectBar");
    if (id) {
      var p = byId(id);
      $("#selectBarName").textContent = L(p, "name");
      $("#selectBarPrice").textContent = priceLabel(p);
      bar.hidden = false;
    } else {
      bar.hidden = true;
    }
    document.body.classList.toggle("has-selection", !!id);
    var ds = $("#detailSelect");
    if (ds) {
      var on2 = ds.getAttribute("data-id") === id;
      ds.setAttribute("aria-pressed", on2 ? "true" : "false");
      ds.textContent = t(on2 ? "pkg.selected" : "pkg.select");
    }
  }

  /* =========================================================
     মোডাল (সাধারণ)
     ========================================================= */
  function openDialog(d) {
    if (typeof d.showModal === "function") { if (!d.open) d.showModal(); }
    else d.setAttribute("open", "");
    document.body.classList.add("is-locked");
  }
  function closeDialog(d) {
    if (typeof d.close === "function") { if (d.open) d.close(); } else d.removeAttribute("open");
    unlockIfNone();
  }
  function unlockIfNone() {
    if (!$$("dialog.modal").some(function (d) { return d.open; })) document.body.classList.remove("is-locked");
  }
  var lastFocus = null;
  var detailModal = $("#detailModal"), orderModal = $("#orderModal");
  function wireDialog(d) {
    d.addEventListener("close", function () {
      unlockIfNone();
      if (lastFocus && lastFocus.focus && document.contains(lastFocus)) { try { lastFocus.focus(); } catch (e) {} }
    });
    d.addEventListener("click", function (e) {
      if (e.target.closest("[data-close]")) { closeDialog(d); return; }
      var panel = $(".modal__panel", d);
      if (panel && !panel.contains(e.target)) closeDialog(d);
    });
  }
  wireDialog(detailModal); wireDialog(orderModal);

  /* =========================================================
     বিস্তারিত (ক্যাটালগ ভিউ)
     ========================================================= */
  function openDetails(id) {
    var p = byId(id);
    if (!p) return;
    var idx = D.packages.indexOf(p);
    lastFocus = document.activeElement;
    var custom = L(p, "customization") || [];
    var pnote = L(p, "priceNote");
    detailModal.innerHTML =
      '<div class="modal__wrap"><div class="modal__panel">' +
        '<button class="icon-btn modal__close" type="button" data-close aria-label="' + esc(t("common.close")) + '">' + CLOSE_ICON + '</button>' +
        '<div class="catalog">' +
          '<div class="catalog__left"><span class="catalog__no">' + esc(t("detail.no", { n: pad2(idx + 1) })) + '</span>' +
            '<div class="frame photo-grain"><img src="' + esc(p.image) + '" alt="' + esc(L(p, "alt") || L(p, "name")) + '" width="600" height="600"></div>' +
            '<p class="catalog__note">' + esc(L(C, "imageNote")) + '</p></div>' +
          '<div class="catalog__right">' +
            '<h2 id="detailTitle">' + esc(L(p, "name")) + '</h2>' +
            '<div class="catalog__price"><strong class="' + (p.price == null ? 'is-text' : '') + '">' + esc(priceLabel(p)) + '</strong>' + (pnote ? '<small>' + esc(pnote) + '</small>' : '') + '</div>' +
            '<p class="catalog__desc">' + esc(L(p, "description")) + '</p>' +
            '<div><h3>' + esc(t("detail.includes")) + '</h3><ul>' + L(p, "includes").map(function (x) { return '<li>' + esc(x) + '</li>'; }).join("") + '</ul></div>' +
            (custom.length ? '<div><h3>' + esc(t("detail.custom")) + '</h3><ul class="is-custom">' + custom.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join("") + '</ul></div>' : '') +
            '<div><h3>' + esc(t("detail.delivery")) + '</h3><p class="catalog__delivery">' + esc(days(L(p, "delivery") || L(C, "deliveryInfo"))) + '</p></div>' +
            '<p class="catalog__note">' + esc(L(C, "priceNote")) + '</p>' +
            '<div class="catalog__actions">' +
              '<button class="btn btn--primary" type="button" id="detailOrder">' + esc(t("pkg.order")) + '</button>' +
              '<button class="btn btn--ghost" type="button" id="detailSelect" data-id="' + esc(p.id) + '" aria-pressed="false">' + esc(t("pkg.select")) + '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div></div>';
    $("#detailOrder").addEventListener("click", function () { closeDialog(detailModal); openOrder(p.id); });
    $("#detailSelect").addEventListener("click", function () { toggleSelect(p.id); });
    syncSelection();
    openDialog(detailModal);
    detailModal.scrollTop = 0;
  }

  /* =========================================================
     অর্ডার ফর্ম ও WhatsApp মেসেজ
     ========================================================= */
  function minDeliveryISO() {
    var d = new Date();
    d.setDate(d.getDate() + minDays());
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  var orderBuilt = false;

  // value = বাংলা (মেসেজে যায়), লেবেল = বর্তমান ভাষা
  function optionList(bnList, enList, placeholder, selectedIdx) {
    var labels = isEn() && enList && enList.length === bnList.length ? enList : bnList;
    return (placeholder ? '<option value="">' + esc(placeholder) + '</option>' : '') +
      bnList.map(function (v, i) { return '<option value="' + esc(v) + '"' + (i === selectedIdx ? ' selected' : '') + '>' + esc(labels[i]) + '</option>'; }).join("");
  }
  function field(id, label, control, opts) {
    opts = opts || {};
    return '<div class="field' + (opts.full ? ' field--full' : '') + '">' +
      '<label for="' + id + '">' + esc(label) + (opts.req ? ' <span class="req" aria-hidden="true">*</span>' : '') + '</label>' +
      control +
      (opts.hint ? '<p class="hint" id="h-' + id + '">' + esc(opts.hint) + '</p>' : '') +
      '<p class="error" id="e-' + id + '" aria-live="polite"></p></div>';
  }
  function input(id, type, extra) {
    return '<input id="' + id + '" name="' + id + '" type="' + type + '" ' + (extra || '') + '>';
  }

  function buildOrder() {
    var O = D.orderOptions;
    var min = minDeliveryISO();
    orderModal.innerHTML =
      '<div class="modal__wrap"><div class="modal__panel order">' +
        '<button class="icon-btn modal__close" type="button" data-close aria-label="' + esc(t("common.close")) + '">' + CLOSE_ICON + '</button>' +

        '<section id="stepForm">' +
          '<div class="order__head"><svg class="seal" aria-hidden="true"><use href="#seal"/></svg>' +
            '<div><h2 id="orderTitle" tabindex="-1">' + esc(t("o.title")) + '</h2><p>' + esc(t("o.step1")) + '</p></div></div>' +
          '<p class="order__notice">' + t("o.notice") + '</p>' +
          '<div class="order__selected" id="orderSelected"></div>' +
          '<form class="form" id="orderForm" novalidate>' +
            '<fieldset><legend>' + esc(t("o.lg.you")) + '</legend>' +
              field("f-cname", t("o.cname"), input("f-cname", "text", 'autocomplete="name" required aria-describedby="e-f-cname"'), { req: 1 }) +
              field("f-cphone", t("o.cphone"), input("f-cphone", "tel", 'inputmode="tel" autocomplete="tel" placeholder="' + esc(t("o.cphone.ph")) + '" required aria-describedby="h-f-cphone e-f-cphone"'), { req: 1, hint: t("o.cphone.hint") }) +
            '</fieldset>' +
            '<fieldset><legend>' + esc(t("o.lg.rec")) + '</legend>' +
              field("f-rname", t("o.rname"), input("f-rname", "text", 'required aria-describedby="e-f-rname"'), { req: 1 }) +
              field("f-rphone", t("o.rphone"), input("f-rphone", "tel", 'inputmode="tel" placeholder="01XXXXXXXXX" required aria-describedby="e-f-rphone"'), { req: 1 }) +
              field("f-raddr", t("o.raddr"), '<textarea id="f-raddr" name="f-raddr" rows="3" required aria-describedby="h-f-raddr e-f-raddr"></textarea>', { req: 1, full: 1, hint: t("o.raddr.hint") }) +
            '</fieldset>' +
            '<fieldset><legend>' + esc(t("o.lg.pkg")) + '</legend>' +
              field("f-pkg", t("o.pkg"), '<select id="f-pkg" name="f-pkg" required aria-describedby="e-f-pkg">' + D.packages.map(function (p) { return '<option value="' + esc(p.id) + '">' + esc(L(p, "name")) + (p.price == null ? '' : ' — ' + money(p.price)) + '</option>'; }).join("") + '</select>', { req: 1, full: 1 }) +
              field("f-occ", t("o.occ"), '<select id="f-occ" name="f-occ" required aria-describedby="e-f-occ">' + optionList(O.occasions, O.occasions_en, t("o.choose")) + '</select>', { req: 1 }) +
              field("f-type", t("o.type"), '<select id="f-type" name="f-type" required aria-describedby="e-f-type">' + optionList(O.letterTypes, O.letterTypes_en, t("o.choose")) + '</select>', { req: 1 }) +
              field("f-lang", t("o.lang"), '<select id="f-lang" name="f-lang" required>' + optionList(O.languages, O.languages_en, "", isEn() ? 1 : 0) + '</select>', { req: 1 }) +
              field("f-date", t("o.date"), input("f-date", "date", 'min="' + min + '" aria-describedby="h-f-date e-f-date"'), { hint: t("o.date.hint", { days: num(minDays()) }) }) +
            '</fieldset>' +
            '<fieldset><legend>' + esc(t("o.lg.msg")) + '</legend>' +
              field("f-msg", t("o.msg"), '<textarea id="f-msg" name="f-msg" rows="4" aria-describedby="h-f-msg"></textarea>', { full: 1, hint: t("o.msg.hint") }) +
              field("f-notes", t("o.notes"), '<textarea id="f-notes" name="f-notes" rows="2" aria-describedby="h-f-notes"></textarea>', { full: 1, hint: t("o.notes.hint") }) +
              '<label class="check field--full"><input type="checkbox" id="f-anon" name="f-anon"> <span>' + esc(t("o.anon")) + '</span></label>' +
            '</fieldset>' +
            '<p class="form__error" id="formError" role="alert" hidden></p>' +
            '<div class="form__actions"><button class="btn btn--primary btn--lg" type="submit">' + esc(t("o.preview")) + ' ' + ARROW_ICON + '</button></div>' +
          '</form>' +
        '</section>' +

        '<section id="stepPreview" hidden>' +
          '<div class="order__head"><svg class="seal" aria-hidden="true"><use href="#seal"/></svg>' +
            '<div><h2 id="previewTitle" tabindex="-1">' + esc(t("p.title")) + '</h2><p>' + esc(t("p.step")) + '</p></div></div>' +
          '<div class="preview">' +
            '<label for="previewText" class="sr-only">' + esc(t("p.label")) + '</label>' +
            '<textarea id="previewText" spellcheck="false"></textarea>' +
            '<p class="meta" id="previewMeta"></p>' +
            (t("p.langNote") ? '<p class="meta">' + esc(t("p.langNote")) + '</p>' : '') +
            '<p class="notice">' + t("p.notice") + ' ' + esc(L(C, "priceNote")) + '</p>' +
            '<div class="form__actions">' +
              '<button class="btn btn--ghost" type="button" id="previewBack">' + esc(t("p.back")) + '</button>' +
              '<button class="btn btn--ghost" type="button" id="previewCopy">' + esc(t("p.copy")) + '</button>' +
              '<a class="btn btn--primary btn--wa" id="sendWa" data-keep href="#" target="_blank" rel="noopener"><svg class="ico ico--fill" aria-hidden="true"><use href="#i-wa"/></svg> ' + esc(t("p.send")) + '</a>' +
            '</div>' +
          '</div>' +
        '</section>' +
      '</div></div>';

    var form = $("#orderForm");
    form.addEventListener("submit", onOrderSubmit);
    form.addEventListener("input", function (e) { clearError(e.target); });
    form.addEventListener("change", function (e) { clearError(e.target); if (e.target.id === "f-pkg") updateSelectedSummary(); });
    $("#previewBack").addEventListener("click", function () { showStep("form"); });
    $("#previewCopy").addEventListener("click", copyPreview);
    $("#previewText").addEventListener("input", refreshSendLink);
    $("#sendWa").addEventListener("click", function () { toast(t("toast.sending")); });
    orderBuilt = true;
  }

  function updateSelectedSummary() {
    var p = byId($("#f-pkg").value);
    if (!p) return;
    $("#orderSelected").innerHTML =
      '<img src="' + esc(p.image) + '" alt="" width="64" height="64">' +
      '<div><small>' + esc(t("o.selected")) + '</small><strong>' + esc(L(p, "name")) + '</strong><span>' + esc(priceLabel(p)) + '</span></div>';
  }

  function openOrder(id) {
    if (!id) {
      toast(t("toast.pickFirst"));
      $("#packages").scrollIntoView({ behavior: "smooth" });
      return;
    }
    lastFocus = document.activeElement;
    if (!orderBuilt) buildOrder();
    $("#f-pkg").value = id;
    $("#f-date").min = minDeliveryISO();
    updateSelectedSummary();
    showStep("form", true);
    openDialog(orderModal);
    orderModal.scrollTop = 0;
  }

  function showStep(which, silent) {
    $("#stepForm").hidden = which !== "form";
    $("#stepPreview").hidden = which !== "preview";
    orderModal.scrollTop = 0;
    if (!silent) {
      var h = $(which === "form" ? "#orderTitle" : "#previewTitle");
      if (h) h.focus({ preventScroll: true });
    }
  }

  /* ---------- যাচাই ---------- */
  function normPhone(v) { return toEn(v).replace(/[\s\-().]/g, ""); }
  function validPhone(v) { return /^\+?\d{7,15}$/.test(normPhone(v)); }
  function setError(el, msg) {
    el.setAttribute("aria-invalid", "true");
    var e = $("#e-" + el.id);
    if (e) e.textContent = msg;
  }
  function clearError(el) {
    if (!el || !el.id) return;
    el.removeAttribute("aria-invalid");
    var e = $("#e-" + el.id);
    if (e) e.textContent = "";
    var fe = $("#formError");
    if (fe) fe.hidden = true;
  }

  function validateOrder() {
    var bad = [];
    function req(id, key) {
      var el = $("#" + id);
      if (!el.value.trim()) { setError(el, t(key)); bad.push(el); return false; }
      return true;
    }
    req("f-cname", "e.cname");
    if (req("f-cphone", "e.cphone") && !validPhone($("#f-cphone").value)) { setError($("#f-cphone"), t("e.phoneBad")); bad.push($("#f-cphone")); }
    req("f-rname", "e.rname");
    if (req("f-rphone", "e.rphone") && !validPhone($("#f-rphone").value)) { setError($("#f-rphone"), t("e.rphoneBad")); bad.push($("#f-rphone")); }
    req("f-raddr", "e.raddr");
    req("f-pkg", "e.pkg");
    req("f-occ", "e.occ");
    req("f-type", "e.type");
    req("f-lang", "e.lang");
    var dt = $("#f-date");
    if (dt.value && dt.value < minDeliveryISO()) { setError(dt, t("e.date", { days: num(minDays()) })); bad.push(dt); }
    return bad;
  }

  /* ---------- WhatsApp মেসেজ (সবসময় বাংলায়, আপনাদের পড়ার সুবিধার জন্য) ---------- */
  function fmtDate(v) {
    if (!v) return "জানানো হয়নি";
    var p = v.split("-");
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    try { return d.toLocaleDateString("bn-BD", { day: "numeric", month: "long", year: "numeric" }); }
    catch (e) { return v; }
  }

  function buildMessage() {
    var v = function (id) { return $("#" + id).value.trim(); };
    var p = byId(v("f-pkg"));
    var lines = [
      "মায়াবার্তা-তে নতুন অর্ডার",
      "",
      "গ্রাহকের নাম: " + v("f-cname"),
      "গ্রাহকের ফোন: " + normPhone($("#f-cphone").value),
      "প্রাপকের নাম: " + v("f-rname"),
      "প্রাপকের ফোন: " + normPhone($("#f-rphone").value),
      "ডেলিভারি ঠিকানা: " + v("f-raddr").replace(/\s*\n\s*/g, ", "),
      "প্যাকেজ: " + p.name,
      "প্যাকেজ মূল্য: " + priceLabelMsg(p) + (p.priceNote ? " (" + p.priceNote + ")" : ""),
      "উপলক্ষ: " + v("f-occ"),
      "চিঠির ধরন: " + v("f-type"),
      "চিঠির ভাষা: " + v("f-lang"),
      "ডাকঘরে পৌঁছে দেওয়ার সম্ভাব্য তারিখ: " + fmtDate(v("f-date")),
      "বিশেষ নির্দেশনা: " + (v("f-notes") || "নেই")
    ];
    if ($("#f-anon").checked) lines.push("প্রেরকের পরিচয়: গোপন রাখতে চাই");
    lines.push("", "চিঠির জন্য আমার অনুভূতি ও বার্তা:", v("f-msg") || "(এখনো জানানো হয়নি — WhatsApp-এ জানাব)");
    return lines.join("\n");
  }

  function onOrderSubmit(e) {
    e.preventDefault();
    var bad = validateOrder();
    var fe = $("#formError");
    if (bad.length) {
      fe.textContent = t("e.form");
      fe.hidden = false;
      bad[0].focus();
      return;
    }
    fe.hidden = true;
    $("#previewText").value = buildMessage();
    refreshSendLink();
    showStep("preview");
  }

  function refreshSendLink() {
    var link = waLink($("#previewText").value);
    $("#sendWa").href = link;
    $("#previewMeta").textContent = link.length > 7000 ? t("p.long") : t("p.hint");
  }

  function copyPreview() {
    var ta = $("#previewText");
    function fallback() {
      ta.focus(); ta.select();
      try { document.execCommand("copy"); toast(t("toast.copied")); }
      catch (e) { toast(t("toast.copyFail")); }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(ta.value).then(function () { toast(t("toast.copied")); }, fallback);
    } else fallback();
  }

  /* =========================================================
     "আপনার অনুভূতি জানান" (গ্রাহকের মতামত → WhatsApp মেসেজ)
     কিছু নিজে থেকে প্রকাশ হয় না; আপনারা দেখে data.js-এ যোগ করবেন।
     ========================================================= */
  var shareModal = $("#shareModal");
  wireDialog(shareModal);
  var shareBuilt = false;

  function buildShare() {
    shareModal.innerHTML =
      '<div class="modal__wrap"><div class="modal__panel order">' +
        '<button class="icon-btn modal__close" type="button" data-close aria-label="' + esc(t("common.close")) + '">' + CLOSE_ICON + '</button>' +
        '<section id="sStepForm">' +
          '<div class="order__head"><svg class="seal" aria-hidden="true"><use href="#seal"/></svg>' +
            '<div><h2 id="shareTitle" tabindex="-1">' + esc(t("s.title")) + '</h2><p>' + esc(t("s.step1")) + '</p></div></div>' +
          '<p class="order__notice">' + t("s.notice") + '</p>' +
          '<form class="form" id="shareForm" novalidate>' +
            '<fieldset>' +
              field("s-name", t("s.name"), input("s-name", "text", 'autocomplete="name" maxlength="60" aria-describedby="h-s-name e-s-name"'), { hint: t("s.name.hint") }) +
              field("s-pkg", t("s.pkg"), '<select id="s-pkg" name="s-pkg">' + '<option value="">' + esc(t("s.pkg.ph")) + '</option>' + D.packages.map(function (p) { return '<option value="' + esc(p.name) + '">' + esc(L(p, "name")) + '</option>'; }).join("") + '</select>', {}) +
              field("s-msg", t("s.msg"), '<textarea id="s-msg" name="s-msg" rows="5" maxlength="700" required aria-describedby="h-s-msg e-s-msg"></textarea>', { req: 1, full: 1, hint: t("s.msg.hint") }) +
              '<label class="check field--full"><input type="checkbox" id="s-consent" name="s-consent"> <span>' + esc(t("s.consent")) + '</span></label>' +
              '<p class="error" id="e-s-consent" aria-live="polite"></p>' +
            '</fieldset>' +
            '<p class="form__error" id="sFormError" role="alert" hidden></p>' +
            '<div class="form__actions"><button class="btn btn--primary btn--lg" type="submit">' + esc(t("s.preview")) + ' ' + ARROW_ICON + '</button></div>' +
          '</form>' +
        '</section>' +
        '<section id="sStepPreview" hidden>' +
          '<div class="order__head"><svg class="seal" aria-hidden="true"><use href="#seal"/></svg>' +
            '<div><h2 id="sPreviewTitle" tabindex="-1">' + esc(t("s.ptitle")) + '</h2><p>' + esc(t("s.pstep")) + '</p></div></div>' +
          '<div class="preview">' +
            '<label for="sPreviewText" class="sr-only">' + esc(t("p.label")) + '</label>' +
            '<textarea id="sPreviewText" spellcheck="false"></textarea>' +
            '<p class="meta" id="sPreviewMeta"></p>' +
            (t("p.langNote") ? '<p class="meta">' + esc(t("p.langNote")) + '</p>' : '') +
            '<p class="notice">' + t("s.pnotice") + '</p>' +
            '<div class="form__actions">' +
              '<button class="btn btn--ghost" type="button" id="sBack">' + esc(t("p.back")) + '</button>' +
              '<button class="btn btn--ghost" type="button" id="sCopy">' + esc(t("p.copy")) + '</button>' +
              '<a class="btn btn--primary btn--wa" id="sSendWa" data-keep href="#" target="_blank" rel="noopener"><svg class="ico ico--fill" aria-hidden="true"><use href="#i-wa"/></svg> ' + esc(t("p.send")) + '</a>' +
            '</div>' +
          '</div>' +
        '</section>' +
      '</div></div>';

    var form = $("#shareForm");
    form.addEventListener("submit", onShareSubmit);
    form.addEventListener("input", function (e) { clearShareError(e.target); });
    form.addEventListener("change", function (e) { clearShareError(e.target); });
    $("#sBack").addEventListener("click", function () { showShareStep("form"); });
    $("#sCopy").addEventListener("click", function () { copyText($("#sPreviewText")); });
    $("#sPreviewText").addEventListener("input", refreshShareLink);
    $("#sSendWa").addEventListener("click", function () { toast(t("toast.sending")); });
    shareBuilt = true;
  }

  function clearShareError(el) {
    if (!el) return;
    if (el.id) { el.removeAttribute("aria-invalid"); var e = $("#e-" + el.id); if (e) e.textContent = ""; }
    var fe = $("#sFormError"); if (fe) fe.hidden = true;
  }

  function showShareStep(which, silent) {
    $("#sStepForm").hidden = which !== "form";
    $("#sStepPreview").hidden = which !== "preview";
    shareModal.scrollTop = 0;
    if (!silent) { var h = $(which === "form" ? "#shareTitle" : "#sPreviewTitle"); if (h) h.focus({ preventScroll: true }); }
  }

  function openShare() {
    if (!C.customerShare) return;
    lastFocus = document.activeElement;
    if (!shareBuilt) buildShare();
    showShareStep("form", true);
    openDialog(shareModal);
    shareModal.scrollTop = 0;
  }

  function onShareSubmit(e) {
    e.preventDefault();
    var bad = [];
    var msg = $("#s-msg"), consent = $("#s-consent");
    if (!msg.value.trim()) { setError(msg, t("e.smsg")); bad.push(msg); }
    if (!consent.checked) { consent.setAttribute("aria-invalid", "true"); $("#e-s-consent").textContent = t("e.sconsent"); bad.push(consent); }
    var fe = $("#sFormError");
    if (bad.length) { fe.textContent = t("e.sform"); fe.hidden = false; bad[0].focus(); return; }
    fe.hidden = true;
    var name = $("#s-name").value.trim();
    var lines = [
      "মায়াবার্তা-তে আমার অনুভূতি / মতামত",
      "",
      "প্রকাশের নাম: " + (name || "একজন গ্রাহক"),
      "প্যাকেজ / সেবা: " + ($("#s-pkg").value || "উল্লেখ করা হয়নি"),
      "",
      "আমার অনুভূতি:",
      msg.value.trim(),
      "",
      "প্রকাশের অনুমতি: হ্যাঁ, আমার এই লেখা ও নাম মায়াবার্তার ওয়েবসাইটে প্রকাশ করতে পারেন।"
    ];
    $("#sPreviewText").value = lines.join("\n");
    refreshShareLink();
    showShareStep("preview");
  }

  function refreshShareLink() {
    var link = waLink($("#sPreviewText").value);
    $("#sSendWa").href = link;
    $("#sPreviewMeta").textContent = link.length > 7000 ? t("p.long") : t("p.hint");
  }

  function copyText(ta) {
    function fallback() {
      ta.focus(); ta.select();
      try { document.execCommand("copy"); toast(t("toast.copied")); }
      catch (e) { toast(t("toast.copyFail")); }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(ta.value).then(function () { toast(t("toast.copied")); }, fallback);
    } else fallback();
  }

  /* =========================================================
     রিভিউ স্লাইডার
     ========================================================= */
  var slider = { timer: null, paused: false, hover: false, focus: false, visible: false, userStopped: false };

  function renderReviews() {
    var items = D.testimonials || [];
    var track = $("#reviewTrack");
    track.innerHTML = items.map(function (r, i) {
      return '<figure class="review" role="group" aria-roledescription="slide" aria-label="' + num(i + 1) + ' / ' + num(items.length) + '">' +
        '<blockquote><p>' + esc(L(r, "text")) + '</p></blockquote>' +
        '<figcaption><span>' + esc(L(r, "who")) + '</span>' + (r.isSample ? '<span class="stamp-sample">' + esc(t("rev.sample")) + '</span>' : '') + '</figcaption></figure>';
    }).join("");
    $("#reviewSlider").hidden = !items.length;
    $("#reviewEmpty").hidden = !!items.length || !C.customerShare;
    $("#revCta").hidden = !C.customerShare;
    track.scrollLeft = 0;
    updateSlider();
    setPlayButton();
  }

  function itemWidth() {
    var it = $(".review", $("#reviewTrack"));
    if (!it) return 0;
    var gap = parseFloat(getComputedStyle($("#reviewTrack")).columnGap || getComputedStyle($("#reviewTrack")).gap) || 20;
    return it.offsetWidth + gap;
  }
  function visibleCount() { var w = itemWidth(); return w ? Math.max(1, Math.round(($("#reviewTrack").clientWidth + 1) / w)) : 1; }

  function updateSlider() {
    var tr = $("#reviewTrack"), n = tr.children.length, w = itemWidth();
    if (!n || !w) return;
    var vis = visibleCount();
    var first = Math.min(n - 1, Math.round(tr.scrollLeft / w));
    var last = Math.min(n, first + vis);
    $("#revCount").textContent = (vis > 1 ? num(first + 1) + "–" + num(last) : num(first + 1)) + " / " + num(n);
    var max = tr.scrollWidth - tr.clientWidth;
    $("#revBar").style.width = (max > 0 ? Math.max(8, Math.min(100, ((tr.scrollLeft + tr.clientWidth) / tr.scrollWidth) * 100)) : 100) + "%";
    $("#revPrev").disabled = tr.scrollLeft <= 2;
    $("#revNext").disabled = tr.scrollLeft >= max - 2;
  }

  function slideBy(dir, wrap) {
    var tr = $("#reviewTrack"), w = itemWidth();
    if (!w) return;
    var max = tr.scrollWidth - tr.clientWidth;
    if (wrap && dir > 0 && tr.scrollLeft >= max - 2) { tr.scrollTo({ left: 0, behavior: reduceMotion ? "auto" : "smooth" }); return; }
    tr.scrollBy({ left: dir * visibleCount() * w, behavior: reduceMotion ? "auto" : "smooth" });
  }

  function setPlayButton() {
    var b = $("#revPlay");
    var running = !slider.paused && !reduceMotion && C.reviewAutoplay !== false;
    b.hidden = reduceMotion || C.reviewAutoplay === false;
    b.innerHTML = running ? PAUSE_ICON : PLAY_ICON;
    b.setAttribute("aria-label", t(running ? "rev.pause" : "rev.play"));
    b.setAttribute("aria-pressed", running ? "false" : "true");
  }

  function autoplayTick() {
    if (slider.paused || slider.hover || slider.focus || !slider.visible || document.hidden) return;
    slideBy(1, true);
  }

  function setupSlider() {
    var tr = $("#reviewTrack");
    tr.addEventListener("scroll", function () {
      if (setupSlider.raf) return;
      setupSlider.raf = requestAnimationFrame(function () { setupSlider.raf = 0; updateSlider(); });
    }, { passive: true });
    window.addEventListener("resize", updateSlider);
    $("#revPrev").addEventListener("click", function () { slider.paused = true; setPlayButton(); slideBy(-1); });
    $("#revNext").addEventListener("click", function () { slider.paused = true; setPlayButton(); slideBy(1); });
    $("#revPlay").addEventListener("click", function () { slider.paused = !slider.paused; setPlayButton(); });
    tr.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); slider.paused = true; setPlayButton(); slideBy(1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); slider.paused = true; setPlayButton(); slideBy(-1); }
    });
    var box = $("#reviewSlider");
    box.addEventListener("mouseenter", function () { slider.hover = true; });
    box.addEventListener("mouseleave", function () { slider.hover = false; });
    box.addEventListener("focusin", function () { slider.focus = true; });
    box.addEventListener("focusout", function () { slider.focus = false; });
    tr.addEventListener("touchstart", function () { slider.hover = true; }, { passive: true });
    tr.addEventListener("touchend", function () { setTimeout(function () { slider.hover = false; }, 4000); }, { passive: true });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) { slider.visible = en[0].isIntersecting; }, { threshold: 0.3 }).observe(box);
    } else slider.visible = true;
    if (!reduceMotion && C.reviewAutoplay !== false) slider.timer = setInterval(autoplayTick, 5500);
  }

  /* =========================================================
     FAQ, সোশ্যাল
     ========================================================= */
  function renderFaq() {
    $("#faqList").innerHTML = D.faqs.map(function (f) {
      return '<details class="reveal"><summary>' + esc(L(f, "q")) + '</summary><div class="faq__a"><p>' + esc(days(L(f, "a"))) + '</p></div></details>';
    }).join("");
  }

  function renderSocial() {
    var s = C.social || {};
    var items = [
      { key: "facebook", label: t("social.fb"), icon: "i-facebook", href: s.facebook },
      { key: "instagram", label: t("social.ig"), icon: "i-instagram", href: s.instagram },
      { key: "email", label: t("social.mail"), icon: "i-mail", href: s.email ? "mailto:" + s.email : "" }
    ];
    $("#socialList").innerHTML = items.map(function (it) {
      var ico = '<svg class="ico" aria-hidden="true"><use href="#' + it.icon + '"/></svg>';
      if (it.href) {
        var ext = it.key !== "email" ? ' target="_blank" rel="noopener noreferrer"' : "";
        return '<li><a class="social__item" href="' + esc(it.href) + '"' + ext + '>' + ico + '<span>' + esc(it.label) + '</span></a></li>';
      }
      return '<li><span class="social__item is-empty">' + ico + '<span>' + esc(it.label) + '</span><small>' + esc(t("social.soon")) + '</small></span></li>';
    }).join("");
  }

  /* ---------- SEO: প্যাকেজ তালিকা (JSON-LD) ---------- */
  function injectSchema() {
    var data = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": isEn() ? "Mayabarta packages" : "মায়াবার্তা প্যাকেজসমূহ",
      "itemListElement": D.packages.map(function (p, i) {
        return {
          "@type": "ListItem", "position": i + 1,
          "item": { "@type": "Product", "name": L(p, "name"), "description": L(p, "tagline"),
            "offers": p.price == null ? undefined : { "@type": "Offer", "priceCurrency": "BDT", "price": String(p.price) } }
        };
      })
    };
    var s = $("#ldPackages");
    if (!s) { s = document.createElement("script"); s.type = "application/ld+json"; s.id = "ldPackages"; document.head.appendChild(s); }
    s.textContent = JSON.stringify(data);
  }

  /* =========================================================
     নেভিগেশন, স্ক্রল-রিভিল
     ========================================================= */
  function setupNav() {
    var toggle = $(".nav-toggle"), nav = $("#site-nav");
    function set(open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", t(open ? "nav.close" : "nav.open"));
    }
    toggle.addEventListener("click", function () { set(!nav.classList.contains("is-open")); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) set(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") set(false); });
    document.addEventListener("click", function (e) { if (!e.target.closest(".site-header")) set(false); });

    var links = $$("[data-nav]");
    var ids = links.map(function (a) { return a.getAttribute("href").slice(1); });
    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var y = window.scrollY + 140, cur = ids[0];
        ids.forEach(function (id) { var s = document.getElementById(id); if (s && s.offsetTop <= y) cur = id; });
        links.forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("href") === "#" + cur); });
        ticking = false;
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  var revealIO = null;
  function setupReveal() {
    var els = $$(".reveal");
    function done(el) { setTimeout(function () { el.classList.remove("reveal", "is-in"); el.style.transitionDelay = ""; }, 900); }
    if (!("IntersectionObserver" in window)) { els.forEach(function (el) { el.classList.add("is-in"); done(el); }); return; }
    if (!revealIO) {
      revealIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          en.target.classList.add("is-in");
          revealIO.unobserve(en.target);
          done(en.target);
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    }
    els.forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 70 + "ms";
      revealIO.observe(el);
    });
  }

  /* =========================================================
     ভাষা পরিবর্তন
     ========================================================= */
  function renderAll() {
    applyStatic();
    renderServices();
    renderPackages();
    renderReviews();
    renderFaq();
    renderSocial();
    injectSchema();
    syncSelection();
  }

  function setLang(l, persist) {
    LANG = l === "en" ? "en" : "bn";
    if (persist) { try { localStorage.setItem("mayabarta-lang", LANG); } catch (e) {} }
    closeDialog(detailModal); closeDialog(orderModal); closeDialog(shareModal);
    orderBuilt = false; orderModal.innerHTML = "";
    shareBuilt = false; shareModal.innerHTML = "";
    renderAll();
    setupReveal();
  }

  function initialLang() {
    var q = null;
    try { q = new URLSearchParams(location.search).get("lang"); } catch (e) {}
    if (q === "en" || q === "bn") return q;
    try { var s = localStorage.getItem("mayabarta-lang"); if (s === "en" || s === "bn") return s; } catch (e) {}
    return C.defaultLang === "en" ? "en" : "bn";
  }

  /* =========================================================
     একবারের ইভেন্ট (delegation)
     ========================================================= */
  $("#shareOpen").addEventListener("click", openShare);
  $("#servicesGrid").addEventListener("click", function (e) {
    var b = e.target.closest("[data-svc]");
    if (!b) return;
    var s = D.services[+b.getAttribute("data-svc")];
    if (s.packageIds.length === 1) openDetails(s.packageIds[0]);
    else highlightPackages(s.packageIds);
  });
  $("#packageGrid").addEventListener("click", function (e) {
    var b = e.target.closest("[data-action]");
    if (!b) return;
    var id = b.closest(".pkg").getAttribute("data-id");
    var a = b.getAttribute("data-action");
    if (a === "details") openDetails(id);
    else if (a === "select") toggleSelect(id);
    else if (a === "order") openOrder(id);
  });
  $("#footerPackages").addEventListener("click", function (e) {
    var a = e.target.closest("[data-open]");
    if (!a) return;
    e.preventDefault();
    openDetails(a.getAttribute("data-open"));
  });
  $("#faqList").addEventListener("toggle", function (e) {
    if (!e.target.open) return;
    $$("details", $("#faqList")).forEach(function (d) { if (d !== e.target) d.open = false; });
  }, true);
  $("#selectBarOrder").addEventListener("click", function () { openOrder(state.selectedId); });
  $("#selectBarClear").addEventListener("click", function () { state.selectedId = null; syncSelection(); });
  $$(".lang__btn").forEach(function (b) {
    b.addEventListener("click", function () {
      var l = b.getAttribute("data-lang");
      if (l !== LANG) setLang(l, true);
    });
  });

  /* ---------- চালু ---------- */
  LANG = initialLang();
  setupNav();
  setupSlider();
  renderAll();
  setupReveal();
})();
