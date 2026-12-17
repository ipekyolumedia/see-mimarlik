/* SEE Mimarlık — ortak betik (veri saklamaz, çerez kullanmaz) */
(function () {
  "use strict";
  var WA = "905078969582";
  var doc = document.documentElement;

  /* açılış */
  function ready() { setTimeout(function () { doc.classList.add("is-ready"); }, 40); }
  setTimeout(ready, 2500); /* yazı tipi gecikirse yine de aç */
  if (document.fonts && document.fonts.ready) { Promise.race([document.fonts.ready, new Promise(function (r) { setTimeout(r, 900); })]).then(ready); }
  else { window.addEventListener("load", ready); }

  /* çizgi animasyonu için uzunluklar */
  document.querySelectorAll(".draw").forEach(function (el) {
    try { var l = Math.ceil(el.getTotalLength()); el.style.setProperty("--len", l); } catch (e) {}
  });

  /* header + menü */
  var hdr = document.querySelector(".hdr");
  var fab = document.querySelector(".fab");
  function onScroll() {
    var y = window.scrollY;
    if (hdr) hdr.classList.toggle("is-solid", y > 30 || doc.classList.contains("menu-open"));
    if (fab) fab.classList.toggle("show", y > window.innerHeight * 0.6);
  }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  var burger = document.querySelector(".burger");
  if (burger) {
    burger.addEventListener("click", function () {
      var open = doc.classList.toggle("menu-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      onScroll();
    });
    document.querySelectorAll(".nav a").forEach(function (a) {
      a.addEventListener("click", function () { doc.classList.remove("menu-open"); burger.setAttribute("aria-expanded", "false"); });
    });
  }

  /* görünür olunca */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }) : null;
  document.querySelectorAll(".rv-up,.mask-in,.steps").forEach(function (el) { io ? io.observe(el) : el.classList.add("in"); });

  /* CAD artı imleci — yalnızca masaüstü, hero içinde */
  var hero = document.querySelector("[data-cross]");
  if (hero && window.matchMedia("(hover:hover) and (pointer:fine)").matches && !window.matchMedia("(prefers-reduced-motion:reduce)").matches) {
    var c = document.createElement("div"); c.className = "cross"; c.setAttribute("aria-hidden", "true");
    c.innerHTML = '<i class="h"></i><i class="v"></i><b></b>'; document.body.appendChild(c);
    var h = c.querySelector(".h"), v = c.querySelector(".v"), lab = c.querySelector("b");
    hero.addEventListener("mousemove", function (e) {
      var r = hero.getBoundingClientRect();
      h.style.top = e.clientY + "px"; v.style.left = e.clientX + "px";
      lab.style.left = e.clientX + "px"; lab.style.top = e.clientY + "px";
      lab.textContent = "X " + String(Math.round(e.clientX - r.left)).padStart(4, "0") + "  Y " + String(Math.round(e.clientY - r.top)).padStart(4, "0");
      c.classList.add("on");
    });
    hero.addEventListener("mouseleave", function () { c.classList.remove("on"); });
  }

  /* çalışma saatleri (Google İşletme Profili, 2026-12-17) */
  var HOURS = { 1: [8, 20], 2: [8, 20], 3: [8, 20], 4: [8, 20], 5: [8, 20], 6: [10, 18], 0: [10, 18] };
  function istanbulNow() {
    try {
      var p = new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Istanbul", weekday: "short", hour: "numeric", minute: "numeric", hour12: false }).formatToParts(new Date());
      var o = {}; p.forEach(function (x) { o[x.type] = x.value; });
      var map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      return { d: map[o.weekday], m: (parseInt(o.hour, 10) % 24) * 60 + parseInt(o.minute, 10) };
    } catch (e) { var n = new Date(); return { d: n.getDay(), m: n.getHours() * 60 + n.getMinutes() }; }
  }
  var now = istanbulNow();
  document.querySelectorAll(".hours li[data-d]").forEach(function (li) {
    if (+li.getAttribute("data-d") === now.d) li.classList.add("today");
  });
  document.querySelectorAll("[data-status]").forEach(function (el) {
    var hh = HOURS[now.d], open = now.m >= hh[0] * 60 && now.m < hh[1] * 60;
    el.classList.toggle("open", open);
    el.querySelector("span").textContent = open ? "Şu an açık · " + hh[1] + ":00'a kadar" : "Şu an kapalı";
  });

  /* harita: tıklayınca yüklenir */
  document.querySelectorAll("[data-map]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var f = document.createElement("iframe");
      f.src = btn.getAttribute("data-map"); f.title = "SEE Mimarlık konum haritası";
      f.loading = "lazy"; f.referrerPolicy = "no-referrer-when-downgrade"; f.allowFullscreen = true;
      btn.replaceWith(f);
    });
  });

  /* keşif talebi → WhatsApp (sitede veri saklanmaz) */
  var form = document.getElementById("kesif");
  if (form) {
    form.querySelectorAll(".chips").forEach(function (g) {
      g.addEventListener("click", function (e) {
        var b = e.target.closest(".chip"); if (!b) return;
        g.querySelectorAll(".chip").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true");
      });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = function (n) { var el = form.elements[n]; return el ? el.value.trim() : ""; };
      var chip = function (n) { var b = form.querySelector('[data-group="' + n + '"] [aria-pressed="true"]'); return b ? b.textContent.trim() : ""; };
      var lines = ["Merhabalar, SEE Mimarlık web sitesinden yazıyorum. Proje görüşmesi / keşif talep ediyorum."];
      if (v("ad")) lines.push("Ad Soyad: " + v("ad"));
      if (chip("hizmet")) lines.push("Hizmet: " + chip("hizmet"));
      if (v("mekan")) lines.push("Mekân: " + v("mekan"));
      if (v("konum")) lines.push("Konum: " + v("konum"));
      if (v("alan")) lines.push("Yaklaşık alan: " + v("alan") + " m²");
      if (v("zaman")) lines.push("Uygun zaman: " + v("zaman"));
      if (v("not")) lines.push("Not: " + v("not"));
      window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
    });
  }

  /* yorum kaydırıcı */
  var track = document.querySelector(".rv__track");
  document.querySelectorAll("[data-rv]").forEach(function (b) {
    b.addEventListener("click", function () {
      if (!track) return;
      var card = track.querySelector(".quote"); var step = card ? card.getBoundingClientRect().width + 18 : 300;
      track.scrollBy({ left: b.getAttribute("data-rv") === "next" ? step : -step, behavior: "smooth" });
    });
  });

  /* sürükle-kaydır şeritler */
  document.querySelectorAll(".reel").forEach(function (el) {
    var down = false, sx = 0, sl = 0, moved = false;
    el.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse") return; down = true; moved = false; sx = e.clientX; sl = el.scrollLeft; });
    window.addEventListener("pointermove", function (e) { if (!down) return; var dx = e.clientX - sx; if (Math.abs(dx) > 4) { moved = true; el.classList.add("drag"); } el.scrollLeft = sl - dx; });
    window.addEventListener("pointerup", function () { down = false; el.classList.remove("drag"); });
    el.addEventListener("click", function (e) { if (moved) { e.preventDefault(); moved = false; } }, true);
    el.addEventListener("dragstart", function (e) { e.preventDefault(); });
  });

  /* yıl */
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
