/* =====================================================================
   main.js — rendering + interaction
   ===================================================================== */
(function () {
  "use strict";

  const $  = function (s, c) { return (c || document).querySelector(s); };
  const $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  const REDUCE = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  /* ---------------- icons ---------------- */
  const ICON = {
    mail:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4.5" width="19" height="15" rx="3"/><path d="M3 7.5l9 6 9-6"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v2.6a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 3.7 2 2 0 0 1 4.1 1.5h2.6a2 2 0 0 1 2 1.7c.1 1 .3 1.9.7 2.8a2 2 0 0 1-.5 2.1L7.8 9.3a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
    pin:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10.5c0 6-8 12.5-8 12.5s-8-6.5-8-12.5a8 8 0 1 1 16 0z"/><circle cx="12" cy="10.3" r="2.9"/></svg>',
    github:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.69-.22.69-.48 0-.24-.01-.87-.01-1.7-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85 0 1.34-.01 2.42-.01 2.75 0 .27.18.58.69.48A10 10 0 0 0 22 12c0-5.52-4.48-10-10-10z"/></svg>',
    linkedin:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3.2 9.2h3.6V21H3.2zM9.3 9.2h3.4v1.6h.1c.5-.9 1.7-1.9 3.6-1.9 3.8 0 4.5 2.4 4.5 5.6V21h-3.6v-5.8c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1V21H9.3z"/></svg>',
    code:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6.5 3.8 12 9 17.5M15 6.5 20.2 12 15 17.5"/></svg>',
    gfg:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="9.2"/><path d="M15.4 9.4a4 4 0 1 0 .3 3.4h-3.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c.6 6.3 5.1 10.8 12 12-6.9 1.2-11.4 5.7-12 12-.6-6.3-5.1-10.8-12-12C6.9 10.8 11.4 6.3 12 0z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };

  /* ---------------- project artwork ---------------- */
  const ART = {
    vrs: '<svg viewBox="0 0 200 120" fill="none"><rect x="14" y="16" width="96" height="60" rx="9" fill="#1E3FB0" opacity=".13"/><rect x="14" y="16" width="96" height="60" rx="9" stroke="#1E3FB0" stroke-width="2" opacity=".5"/><path d="M53 33l24 13-24 13z" fill="#1E3FB0"/><rect x="124" y="60" width="13" height="30" rx="4" fill="#6C8BFF"/><rect x="144" y="42" width="13" height="48" rx="4" fill="#3A63E8"/><rect x="164" y="24" width="13" height="66" rx="4" fill="#1E3FB0"/><circle cx="170" cy="14" r="6" fill="#1E3FB0"/><path d="M167.6 14l1.8 1.8 3.2-3.4" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><rect x="24" y="86" width="56" height="6" rx="3" fill="#1E3FB0" opacity=".3"/><rect x="24" y="97" width="34" height="6" rx="3" fill="#1E3FB0" opacity=".18"/></svg>',
    sql: '<svg viewBox="0 0 200 120" fill="none"><rect x="12" y="20" width="78" height="80" rx="10" fill="#fff" opacity=".65"/><rect x="12" y="20" width="78" height="80" rx="10" stroke="#1E3FB0" stroke-width="2" opacity=".45"/><rect x="22" y="33" width="44" height="6" rx="3" fill="#3A63E8" opacity=".75"/><rect x="22" y="46" width="58" height="6" rx="3" fill="#1E3FB0" opacity=".3"/><rect x="22" y="59" width="36" height="6" rx="3" fill="#1E3FB0" opacity=".3"/><rect x="22" y="72" width="50" height="6" rx="3" fill="#1E3FB0" opacity=".3"/><path d="M96 60h16m-5-5 5 5-5 5" stroke="#1E3FB0" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="156" cy="34" rx="30" ry="10" fill="#3A63E8"/><path d="M126 34v30c0 5.5 13.4 10 30 10s30-4.5 30-10V34" fill="#1E3FB0" opacity=".85"/><ellipse cx="156" cy="64" rx="30" ry="10" fill="#6C8BFF"/><ellipse cx="156" cy="64" rx="30" ry="10" fill="none" stroke="#fff" stroke-width="1.4" opacity=".5"/></svg>',
    chart: '<svg viewBox="0 0 200 120" fill="none"><rect x="14" y="14" width="172" height="92" rx="12" fill="#fff" opacity=".55"/><rect x="14" y="14" width="172" height="92" rx="12" stroke="#1E3FB0" stroke-width="2" opacity=".4"/><rect x="34" y="62" width="18" height="30" rx="5" fill="#6C8BFF"/><rect x="62" y="48" width="18" height="44" rx="5" fill="#3A63E8"/><rect x="90" y="56" width="18" height="36" rx="5" fill="#6C8BFF"/><rect x="118" y="34" width="18" height="58" rx="5" fill="#1E3FB0"/><rect x="146" y="44" width="18" height="48" rx="5" fill="#3A63E8"/><path d="M34 60 71 44l28 10 28-20 28 8" stroke="#0B1B4D" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/><circle cx="127" cy="34" r="4.6" fill="#0B1B4D"/></svg>'
  };

  /* ---------------- 1. PRELOADER ---------------- */
  (function preload() {
    const pre = $("#preloader"), bar = $("#preBar"), num = $("#preNum");
    let p = 0, done = false;
    function finish() {
      if (done) return;
      done = true;
      p = 100; bar.style.width = "100%"; num.textContent = "100";
      setTimeout(function () {
        pre.classList.add("done");
        document.body.classList.add("loaded");
      }, 320);
    }
    const timer = setInterval(function () {
      p = Math.min(p + Math.random() * 16 + 5, 96);
      bar.style.width = p + "%";
      num.textContent = Math.floor(p);
      if (p >= 96) clearInterval(timer);
    }, 110);
    window.addEventListener("load", function () { clearInterval(timer); setTimeout(finish, 350); });
    setTimeout(function () { clearInterval(timer); finish(); }, 4200);  // hard safety net
  })();

  /* ---------------- 2. RENDER CONTENT ---------------- */
  const C = window.CONFIG || {};

  // hero strip
  (function () {
    const el = $("#heroStrip"); if (!el) return;
    const items = [
      { icon: ICON.mail,     label: C.email,            href: "mailto:" + C.email },
      { icon: ICON.phone,    label: C.phone,            href: "tel:" + String(C.phone).replace(/\s/g, "") },
      { icon: ICON.github,   label: "github.com/abi672003", href: C.links.github },
      { icon: ICON.linkedin, label: "LinkedIn",         href: C.links.linkedin }
    ];
    el.innerHTML = items.map(function (i) {
      return '<a class="hs-item" href="' + esc(i.href) + '" target="_blank" rel="noopener" data-cursor="link">'
           + i.icon + '<span>' + esc(i.label) + '</span></a>';
    }).join("");
  })();

  // marquee
  (function () {
    const el = $("#marqueeTrack"); if (!el) return;
    const one = C.marquee.map(function (w) { return "<span>" + esc(w) + "</span>"; }).join("");
    el.innerHTML = one + one;
  })();

  // skills
  (function () {
    const el = $("#skillGrid"); if (!el) return;
    el.innerHTML = C.skills.map(function (s, i) {
      return '<div class="skill reveal" tabindex="0" style="transition-delay:' + (i * 55) + 'ms">'
        + '<div class="skill-in">'
        + '<div class="skill-face">'
        + '<span class="sk-tile" style="background:' + esc(s.tint) + ';color:#fff">' + esc(s.letter) + '</span>'
        + '<b>' + esc(s.name) + '</b></div>'
        + '<div class="skill-face skill-back"><b>' + esc(s.name) + '</b><span>' + esc(s.note) + '</span></div>'
        + '</div></div>';
    }).join("");
  })();

  // bars
  (function () {
    const el = $("#skillBars"); if (!el) return;
    el.innerHTML = C.bars.map(function (b) {
      return '<div class="bar-row"><div class="bar-top"><b>' + esc(b.label) + '</b><span>' + b.value + '%</span></div>'
        + '<div class="bar-track"><i class="bar-fill" data-v="' + b.value + '"></i></div></div>';
    }).join("");
  })();

  // projects
  (function () {
    const el = $("#projectGrid"); if (!el) return;
    el.innerHTML = C.projects.map(function (p, i) {
      return '<article class="proj reveal tilt" tabindex="0" role="button" data-i="' + i + '" '
        + 'aria-label="Open details for ' + esc(p.title) + '" style="transition-delay:' + (i * 90) + 'ms">'
        + '<div class="proj-art">' + (ART[p.art] || ART.chart) + '</div>'
        + '<div class="proj-body">'
        + '<span class="proj-kicker">' + esc(p.kicker) + '</span>'
        + '<h3>' + esc(p.title) + '</h3>'
        + '<p>' + esc(p.summary) + '</p>'
        + '<div class="tags">' + p.tags.map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join("") + '</div>'
        + '<span class="proj-more">View case study ' + ICON.arrow + '</span>'
        + '</div></article>';
    }).join("");
  })();

  // timeline
  (function () {
    const el = $("#timeline"); if (!el) return;
    el.innerHTML = C.timeline.map(function (t, i) {
      return '<article class="tl ' + esc(t.type) + ' reveal" style="transition-delay:' + (i * 70) + 'ms">'
        + '<span class="tl-type">' + (t.type === "work" ? "Experience" : "Education") + '</span>'
        + '<span class="tl-date">' + esc(t.date) + '</span>'
        + '<h3>' + esc(t.role) + '</h3>'
        + '<div class="org">' + esc(t.org) + '</div>'
        + '<div class="meta">' + esc(t.meta) + '</div>'
        + (t.body ? '<p>' + esc(t.body) + '</p>' : '')
        + '</article>';
    }).join("");
  })();

  // awards + certs
  (function () {
    const a = $("#awardGrid"), r = $("#certRail");
    if (a) a.innerHTML = C.awards.map(function (w, i) {
      return '<article class="award reveal" style="transition-delay:' + (i * 80) + 'ms">'
        + '<span class="aw-year">' + esc(w.year) + '</span>'
        + '<div class="aw-rank">' + esc(w.rank) + '</div>'
        + '<h3>' + esc(w.title) + '</h3><p>' + esc(w.note) + '</p></article>';
    }).join("");
    if (r) r.innerHTML = C.certificates.map(function (c, i) {
      return '<span class="cert reveal" style="transition-delay:' + (i * 45) + 'ms">' + ICON.spark + esc(c) + '</span>';
    }).join("");
  })();

  // contact list + socials
  (function () {
    const list = $("#contactList"), soc = $("#socials");
    if (list) list.innerHTML =
        '<li><a href="mailto:' + esc(C.email) + '" data-cursor="link">' + ICON.mail + esc(C.email) + '</a>'
      + '<button type="button" class="copy-mail" id="copyMail">copy</button></li>'
      + '<li><a href="tel:' + esc(String(C.phone).replace(/\s/g, "")) + '" data-cursor="link">' + ICON.phone + esc(C.phone) + '</a></li>'
      + '<li><span>' + ICON.pin + esc(C.location) + '</span></li>';

    if (soc) {
      const s = [
        { h: C.links.github,   i: ICON.github,   n: "GitHub" },
        { h: C.links.linkedin, i: ICON.linkedin, n: "LinkedIn" },
        { h: C.links.leetcode, i: ICON.code,     n: "LeetCode" },
        { h: C.links.gfg,      i: ICON.gfg,      n: "GeeksforGeeks" },
        { h: "mailto:" + C.email, i: ICON.mail,  n: "Email" }
      ];
      soc.innerHTML = s.map(function (x) {
        return '<a class="soc" href="' + esc(x.h) + '" target="_blank" rel="noopener" title="' + esc(x.n)
             + '" aria-label="' + esc(x.n) + '" data-cursor="link">' + x.i + '</a>';
      }).join("");
    }
  })();

  $("#year").textContent = new Date().getFullYear();

  /* ---------------- 3. REVEAL ON SCROLL ---------------- */
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add("in");
      io.unobserve(en.target);
      if (en.target.id === "about") runCounters();
      $$(".bar-fill", en.target).forEach(function (f) { f.style.width = f.dataset.v + "%"; });
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
  $$(".reveal").forEach(function (e) { io.observe(e); });
  const barsWrap = $(".bars-wrap"); if (barsWrap) io.observe(barsWrap);

  /* counters */
  let counted = false;
  function runCounters() {
    if (counted) return; counted = true;
    $$(".count").forEach(function (el) {
      const to = parseFloat(el.dataset.to), dec = parseInt(el.dataset.dec || "0", 10);
      if (REDUCE) { el.textContent = to.toFixed(dec); return; }
      const t0 = performance.now(), dur = 1500;
      (function step(now) {
        const k = Math.min((now - t0) / dur, 1);
        el.textContent = (to * (1 - Math.pow(1 - k, 3))).toFixed(dec);
        if (k < 1) requestAnimationFrame(step);
      })(t0);
    });
  }
  const aboutSec = $("#about");
  if (aboutSec) new IntersectionObserver(function (e, o) {
    if (e[0].isIntersecting) { runCounters(); o.disconnect(); }
  }, { threshold: 0.25 }).observe(aboutSec);

  /* ---------------- 4. NAV ---------------- */
  const nav = $("#nav"), navLinks = $("#navLinks"), burger = $("#burger");
  const secs = $$("section[id]");

  function onScroll() {
    const y = window.scrollY;
    nav.classList.toggle("stuck", y > 40);
    const h = document.documentElement.scrollHeight - window.innerHeight;
    $("#scrollProgress").style.width = (h > 0 ? (y / h) * 100 : 0) + "%";

    let cur = "home";
    secs.forEach(function (s) { if (y >= s.offsetTop - window.innerHeight * 0.35) cur = s.id; });
    $$("a", navLinks).forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("href") === "#" + cur);
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  burger.addEventListener("click", function () {
    const open = navLinks.classList.toggle("open");
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
  });
  $$("a", navLinks).forEach(function (a) {
    a.addEventListener("click", function () {
      navLinks.classList.remove("open"); burger.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------------- 5. THEME ---------------- */
  const root = document.documentElement;   // initial value set in <head>
  $("#themeBtn").addEventListener("click", function () {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("abitha-theme", next); } catch (e) {}
    window.dispatchEvent(new CustomEvent("themechange", { detail: next }));
  });

  /* ---------------- 6. CURSOR ---------------- */
  (function () {
    if (REDUCE || !window.matchMedia("(pointer:fine)").matches) return;
    const dot = $("#cursorDot"), ring = $("#cursorRing");
    let x = 0, y = 0, rx = 0, ry = 0;
    document.addEventListener("pointermove", function (e) {
      x = e.clientX; y = e.clientY;
      document.body.classList.add("cursor-on");
      dot.style.transform = "translate(" + x + "px," + y + "px)";
    }, { passive: true });
    (function loop() {
      rx += (x - rx) * 0.16; ry += (y - ry) * 0.16;
      ring.style.transform = "translate(" + rx + "px," + ry + "px)";
      requestAnimationFrame(loop);
    })();
    document.addEventListener("pointerover", function (e) {
      const t = e.target.closest("a,button,[data-cursor],.proj,.skill");
      document.body.classList.toggle("cursor-hover", !!t);
    });
  })();

  /* ---------------- 7. 3D TILT ---------------- */
  function tilt(el, max, scale) {
    if (REDUCE || !window.matchMedia("(pointer:fine)").matches) return;
    el.addEventListener("pointermove", function (e) {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = "perspective(900px) rotateY(" + (px * max) + "deg) rotateX("
        + (-py * max) + "deg) translateY(-6px) scale(" + (scale || 1.01) + ")";
    });
    el.addEventListener("pointerleave", function () { el.style.transform = ""; });
  }
  $$(".proj").forEach(function (p) { tilt(p, 7); });
  const pf = $(".photo-frame"); if (pf) tilt(pf, 6, 1.0);

  // hero headline parallax
  (function () {
    const w = $("#heroTilt"); if (!w || REDUCE) return;
    const word = $(".word", w), sig = $(".signature", w);
    window.addEventListener("pointermove", function (e) {
      const px = (e.clientX / window.innerWidth - 0.5), py = (e.clientY / window.innerHeight - 0.5);
      word.style.transform = "rotateY(" + (px * 9) + "deg) rotateX(" + (-py * 7) + "deg) translateZ(32px)";
      if (sig) sig.style.marginLeft = (px * 22) + "px";
    }, { passive: true });
  })();

  /* ---------------- 8. PROJECT MODAL ---------------- */
  const modal = $("#modal"), mBody = $("#modalBody");
  let lastFocus = null;

  function openModal(i) {
    const p = C.projects[i]; if (!p) return;
    lastFocus = document.activeElement;
    mBody.innerHTML =
        '<span class="proj-kicker">' + esc(p.kicker) + '</span>'
      + '<h3 id="modalTitle">' + esc(p.title) + '</h3>'
      + '<div class="tags">' + p.tags.map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join("") + '</div>'
      + (p.metrics && p.metrics.length
          ? '<div class="modal-metrics">' + p.metrics.map(function (m) {
              return '<div class="mm"><b>' + esc(m.n) + '</b><span>' + esc(m.l) + '</span></div>';
            }).join("") + '</div>'
          : '')
      + '<ul>' + p.points.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + '</ul>'
      + '<div class="modal-actions">'
      + (p.repo ? '<a class="btn btn-primary btn-sm" href="' + esc(p.repo) + '" target="_blank" rel="noopener">View code</a>' : '')
      + (p.demo ? '<a class="btn btn-ghost btn-sm" href="' + esc(p.demo) + '" target="_blank" rel="noopener">Live demo</a>' : '')
      + '<a class="btn btn-ghost btn-sm" href="#contact" data-close>Ask me about it</a>'
      + '</div>';
    modal.hidden = false;
    requestAnimationFrame(function () { modal.classList.add("show"); });
    document.body.style.overflow = "hidden";
    $(".modal-x").focus();
  }
  function closeModal() {
    modal.classList.remove("show");
    document.body.style.overflow = "";
    setTimeout(function () { modal.hidden = true; }, 380);
    if (lastFocus) lastFocus.focus();
  }
  document.addEventListener("click", function (e) {
    const card = e.target.closest(".proj");
    if (card) { openModal(+card.dataset.i); return; }
    if (e.target.closest("[data-close]")) closeModal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !modal.hidden) closeModal();
    const card = e.target.closest ? e.target.closest(".proj") : null;
    if (card && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openModal(+card.dataset.i); }
  });

  /* ---------------- 9. COPY EMAIL ---------------- */
  document.addEventListener("click", function (e) {
    const b = e.target.closest("#copyMail");
    if (!b) return;
    e.preventDefault();
    const done = function () { b.textContent = "copied!"; setTimeout(function () { b.textContent = "copy"; }, 1800); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(C.email).then(done).catch(function () { b.textContent = C.email; });
    } else { b.textContent = C.email; }
  });

  /* ---------------- 10. CONTACT FORM ---------------- */
  (function () {
    const form = $("#contactForm"); if (!form) return;
    const status = $("#formStatus"), btn = $("#sendBtn"), label = $(".send-label", btn);
    const KEY = (C.web3formsKey || "").trim();
    const KEY_READY = KEY.length > 10 && KEY.indexOf("PASTE_YOUR_KEY") === -1;

    function say(msg, kind) {
      status.innerHTML = msg;
      status.className = "form-status" + (kind ? " " + kind : "");
    }
    function mailtoFallback(d) {
      const subject = encodeURIComponent(d.subject || ("Portfolio enquiry from " + d.name));
      const body = encodeURIComponent(d.message + "\n\n— " + d.name + "\n" + d.email);
      return "mailto:" + C.email + "?subject=" + subject + "&body=" + body;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const d = {
        name: $("#cfName").value.trim(),
        email: $("#cfEmail").value.trim(),
        subject: $("#cfSubject").value.trim(),
        message: $("#cfMessage").value.trim()
      };

      // validation
      let bad = false;
      [["#cfName", d.name.length >= 2], ["#cfEmail", /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)],
       ["#cfMessage", d.message.length >= 10]].forEach(function (pair) {
        const f = $(pair[0]).parentElement;
        f.classList.toggle("err", !pair[1]);
        if (!pair[1]) bad = true;
      });
      if (bad) { say("Please add your name, a valid email and a message of at least 10 characters.", "bad"); return; }
      if (form.querySelector('[name="botcheck"]').checked) return;   // honeypot

      btn.disabled = true; label.textContent = "Sending…"; say("");

      if (!KEY_READY) {
        btn.disabled = false; label.textContent = "Send message";
        say('Direct sending isn\'t switched on yet — <a href="' + mailtoFallback(d)
          + '">open this message in your email app</a>, or write to <strong>' + esc(C.email) + '</strong>.', "bad");
        return;
      }

      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: KEY,
          name: d.name,
          email: d.email,
          subject: d.subject || ("Portfolio message from " + d.name),
          message: d.message,
          from_name: "Portfolio — " + d.name,
          replyto: d.email
        })
      })
      .then(function (r) { return r.json().catch(function () { return { success: r.ok }; }); })
      .then(function (json) {
        if (json && json.success) {
          form.reset();
          say("Thanks " + esc(d.name.split(" ")[0]) + " — your message is on its way. I'll reply soon.", "ok");
        } else {
          throw new Error((json && json.message) || "rejected");
        }
      })
      .catch(function () {
        say('That didn\'t go through — <a href="' + mailtoFallback(d)
          + '">send it from your email app</a> instead, or write to <strong>' + esc(C.email) + '</strong>.', "bad");
      })
      .finally(function () { btn.disabled = false; label.textContent = "Send message"; });
    });

    $$(".field input, .field textarea").forEach(function (i) {
      i.addEventListener("input", function () { i.parentElement.classList.remove("err"); });
    });
  })();

})();
