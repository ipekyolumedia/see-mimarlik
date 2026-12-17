/* SEE Mimarlık — projeler sayfası: filtre, masonry, lightbox, pafta görüntüleyici
   Veri: assets/data/projeler.js (SEE_PROJELER, SEE_KATEGORILER, SEE_TURLER) */
(function () {
  "use strict";
  var P = window.SEE_PROJELER || [], K = window.SEE_KATEGORILER || [], T = window.SEE_TURLER || {};
  var BIG = "assets/img/p/", SMALL = "assets/img/t/";
  var katAd = {}; K.forEach(function (k) { katAd[k.anahtar] = k.ad; });
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  function thumb(p) { return p.kucuk === false ? BIG + p.dosya : SMALL + p.dosya; }

  /* ---------- sayaçlar ---------- */
  var setText = function (sel, v) { var el = document.querySelector(sel); if (el) el.textContent = v; };
  setText("[data-count=gorsel]", P.length);
  setText("[data-count=kategori]", K.filter(function (k) { return P.some(function (p) { return p.kategori === k.anahtar; }); }).length);
  setText("[data-count=cizim]", P.filter(function (p) { return /render|plan|cizim/.test(p.tur); }).length);

  /* ---------- filtreler ---------- */
  var bar = document.getElementById("filtre");
  var grid = document.getElementById("galeri");
  var current = "hepsi";
  if (bar) {
    var html = '<button type="button" class="chip" data-k="hepsi" aria-pressed="true">Tümü<sup>' + P.length + "</sup></button>";
    K.forEach(function (k) {
      var n = P.filter(function (p) { return p.kategori === k.anahtar; }).length;
      if (n) html += '<button type="button" class="chip" data-k="' + k.anahtar + '" aria-pressed="false">' + esc(k.ad) + "<sup>" + n + "</sup></button>";
    });
    bar.innerHTML = html;
    bar.addEventListener("click", function (e) { var b = e.target.closest(".chip"); if (b) filter(b.getAttribute("data-k"), true); });
  }

  /* ---------- galeri ---------- */
  if (grid) {
    grid.innerHTML = P.map(function (p, i) {
      return '<button type="button" class="tile" data-i="' + i + '" data-k="' + p.kategori + '" aria-label="' + esc(p.baslik) + ' — büyüt">' +
        '<span class="tile__img"><span class="badge">' + esc(T[p.tur] || p.tur) + '</span><img src="' + thumb(p) + '" alt="' + esc(p.baslik) + '" loading="lazy" decoding="async" width="' + p.w + '" height="' + p.h + '" onerror="this.onerror=null;this.src=\'' + BIG + p.dosya + '\'"></span>' +
        '<span class="tile__cap"><b>' + esc(p.baslik) + '</b><span class="mono">' + esc(katAd[p.kategori] || "") + "</span></span></button>";
    }).join("");
    grid.addEventListener("click", function (e) {
      var t = e.target.closest(".tile"); if (!t) return;
      var list = visible(); openLB(list, list.indexOf(+t.getAttribute("data-i")));
    });
  }
  function visible() {
    return P.map(function (p, i) { return i; }).filter(function (i) { return current === "hepsi" || P[i].kategori === current; });
  }
  function filter(k, push) {
    current = katAd[k] ? k : "hepsi";
    if (bar) bar.querySelectorAll(".chip").forEach(function (c) { c.setAttribute("aria-pressed", c.getAttribute("data-k") === current ? "true" : "false"); });
    if (grid) grid.querySelectorAll(".tile").forEach(function (t, n) {
      var show = current === "hepsi" || t.getAttribute("data-k") === current;
      t.classList.toggle("hide", !show);
      if (show) { t.classList.add("fade"); setTimeout(function () { t.classList.remove("fade"); }, 30 + Math.min(n, 12) * 35); }
    });
    if (push && history.replaceState) history.replaceState(null, "", current === "hepsi" ? location.pathname : "?k=" + current);
  }
  var q = new URLSearchParams(location.search).get("k");
  if (q) filter(q, false);

  /* ---------- lightbox ---------- */
  var lb = document.getElementById("lb"), lbImg, lbT, lbS, lbN, list = [], pos = 0, lastFocus;
  if (lb) {
    lbImg = lb.querySelector(".lb__stage img"); lbT = lb.querySelector("[data-lb=t]"); lbS = lb.querySelector("[data-lb=s]"); lbN = lb.querySelector("[data-lb=n]");
    lb.querySelector(".lb__prev").addEventListener("click", function () { step(-1); });
    lb.querySelector(".lb__next").addEventListener("click", function () { step(1); });
    lb.querySelector(".lb__close").addEventListener("click", closeLB);
    lbImg.addEventListener("click", function () { lbImg.classList.toggle("zoom"); });
    lb.querySelector(".lb__stage").addEventListener("click", function (e) { if (e.target === e.currentTarget) closeLB(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") closeLB(); else if (e.key === "ArrowRight") step(1); else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "Tab") { var f = lb.querySelectorAll("button"); if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); } }
    });
    var sx = null;
    lb.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) { if (sx === null || lbImg.classList.contains("zoom")) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1); sx = null; });
  }
  function show() {
    var p = P[list[pos]];
    lbImg.classList.remove("zoom"); lbImg.style.opacity = 0;
    var im = new Image(); im.onload = im.onerror = function () { lbImg.src = BIG + p.dosya; lbImg.alt = p.baslik; lbImg.style.opacity = 1; }; im.src = BIG + p.dosya;
    lbT.textContent = p.baslik; lbS.textContent = (katAd[p.kategori] || "") + " · " + (T[p.tur] || p.tur);
    lbN.textContent = String(pos + 1).padStart(2, "0") + " / " + String(list.length).padStart(2, "0");
    [list[pos + 1], list[pos - 1]].forEach(function (i) { if (i !== undefined) { var x = new Image(); x.src = BIG + P[i].dosya; } });
  }
  function openLB(l, i) { list = l; pos = Math.max(0, i); lastFocus = document.activeElement; lb.classList.add("open"); lb.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; show(); lb.querySelector(".lb__close").focus(); }
  function closeLB() { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); }
  function step(d) { pos = (pos + d + list.length) % list.length; show(); }

  /* ---------- pafta: çizim · render · plan ---------- */
  var pf = document.getElementById("pafta");
  if (pf) {
    var TURS = [["plan", "Plan"], ["cizim", "Teknik çizim"], ["render", "3B render"]];
    var groups = TURS.map(function (t) { return { k: t[0], ad: t[1], ids: P.map(function (p, i) { return p.tur === t[0] ? i : -1; }).filter(function (i) { return i > -1; }) }; })
      .filter(function (g) { return g.ids.length; });
    var tabs = pf.querySelector(".pafta__tabs"), lst = pf.querySelector(".pafta__list"), view = pf.querySelector(".pafta__view button"), vImg = view.querySelector("img");
    var g = groups[0], at = 0;
    tabs.innerHTML = groups.map(function (gr, n) { return '<button type="button" role="tab" aria-selected="' + (n === 0) + '" data-g="' + n + '">' + esc(gr.ad) + " (" + gr.ids.length + ")</button>"; }).join("");
    tabs.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; g = groups[+b.getAttribute("data-g")]; at = 0; tabs.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-selected", x === b ? "true" : "false"); }); renderList(); pick(0); });
    lst.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) pick(+b.getAttribute("data-n")); });
    view.addEventListener("click", function () { openLB(g.ids, at); });
    function renderList() {
      lst.innerHTML = g.ids.map(function (i, n) { return '<button type="button" data-n="' + n + '" aria-label="' + esc(P[i].baslik) + '"><img src="' + thumb(P[i]) + '" alt="" loading="lazy" onerror="this.onerror=null;this.src=\'' + BIG + P[i].dosya + '\'"></button>'; }).join("");
    }
    function pick(n) {
      at = n; var p = P[g.ids[n]];
      vImg.style.opacity = 0;
      setTimeout(function () { vImg.src = BIG + p.dosya; vImg.alt = p.baslik; vImg.onload = function () { vImg.style.opacity = 1; }; }, 150);
      lst.querySelectorAll("button").forEach(function (b, k) { b.setAttribute("aria-current", k === n ? "true" : "false"); });
      pf.querySelector("[data-tb=proje]").textContent = p.baslik;
      pf.querySelector("[data-tb=kat]").textContent = katAd[p.kategori] || "—";
      pf.querySelector("[data-tb=tur]").textContent = T[p.tur] || p.tur;
      pf.querySelector("[data-tb=no]").textContent = g.k.toUpperCase().slice(0, 3) + "-" + String(n + 1).padStart(2, "0") + " / " + String(g.ids.length).padStart(2, "0");
    }
    if (groups.length) { renderList(); pick(0); } else { pf.hidden = true; }
  }
})();
