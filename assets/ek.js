/* ericforboco.com site code (started by loader.js).
   Squarespace Code Block:  <div data-ek-page="wildfire"></div>
                            <script src="https://ericforboco.github.io/site/loader.js"></script>
   Loads the shared styles, draws the site header and footer, and fills the block with NAME/content.html. */
(function boot(tries) {
  tries = tries || 0;
  var BASE = "https://ericforboco.github.io/site/";

  /* ---- site settings: edit these to change the menu ---- */
  var EMAIL = "eric.kean1@gmail.com";
  var PAID_FOR = "Paid for by Eric Kean for Boulder County";
  /* Donations: paste the ActBlue form link here once ActBlue approves the account (e.g. "https://secure.actblue.com/donate/ericforboco").
     Empty = the /donate page shows "opening soon" in place of live buttons. LIMIT = the per-person, per-election limit (adjusts in 2027). */
  var DONATE_URL = "https://secure.actblue.com/donate/eric-kean-1";
  var DONATE_LIMIT = 1425;
  window.EK_DONATE = { url: DONATE_URL, limit: DONATE_LIMIT };
  /* subs = subpages: shown in the Issues fly-out, the phone menu and the footer, and they light up Issues when open. */
  var ISSUES = [
    { label: "Housing & Affordability", href: "/affordability",
      subs: [{ label: "Starter Homes", href: "/starter-homes" }] },
    { label: "Climate & the Environment", href: "/climate",
      subs: [{ label: "Electrification", href: "/buildings-electrification" },
             { label: "Transportation", href: "/transportation" },
             { label: "CEMEX", href: "/cemex" },
             { label: "Data Centers", href: "/data-centers" }] },
    { label: "Open Space & Access", href: "/openspace" },
    { label: "Wildfire Mitigation", href: "/wildfire" }
  ];
  var MENU = [
    { label: "Issues", items: ISSUES },
    { label: "About Eric", href: "/#about" },
    { label: "FAQs", href: "/faq" }
  ];
  var CONTACT = { label: "Get in touch", href: "/contact-us" };
  /* Pages shared on their own, before launch: no menu or links to the rest of the site. */
  var STANDALONE = [];
  /* Pages that skip the "Get in touch" band above the footer. */
  var NO_BAND = ["contact"];

  var mounts = document.querySelectorAll("[data-ek-page]:not([data-ek-loaded])");
  /* Newer Squarespace pages briefly take the page apart while they load; if the mount isn't there yet, look again for up to 10 seconds. */
  if (!mounts.length) { if (tries < 50 && !document.querySelector(".ek-header")) setTimeout(function () { boot(tries + 1); }, 200); return; }
  var first = mounts[0].getAttribute("data-ek-page");
  var standalone = STANDALONE.indexOf(first) > -1;
  var stamp = "?v=" + Date.now();

  function get(path) {
    return fetch(BASE + path + stamp, { cache: "no-store" }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.text();
    });
  }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  var here = location.pathname.replace(/\/+$/, "") || "/";
  function inSubs(x, path) { return (x.subs || []).some(function (y) { return y.href === path; }); }
  function subLinks(x) { return x.subs.map(function (y) { return '<li><a href="' + y.href + '"' + cur(y.href) + ">" + esc(y.label) + "</a></li>"; }).join(""); }
  /* Donate buttons (header, phone menu, footer): /donate until DONATE_URL is set, then straight to ActBlue, tagged by where it was clicked. */
  function donateHref(src) {
    if (!DONATE_URL) return "/donate";
    return DONATE_URL + (DONATE_URL.indexOf("?") > -1 ? "&" : "?") + "refcode=" + src;
  }
  function donateLink(cls, src) {
    var h = donateHref(src);
    return '<a class="' + cls + '" href="' + h + '"' + (h === here ? ' aria-current="page"' : "") + ">Donate</a>";
  }
  function cur(href) { return href.split("#")[0] === here && href.indexOf("#") < 0 ? ' aria-current="page"' : ""; }

  /* ---- header, menu, footer ---- */
  function brand(link) {
    var inner = "<b>Eric Kean</b><small>for County Commissioner</small>";
    return link ? '<a class="ek-brand" href="/">' + inner + "</a>" : '<span class="ek-brand">' + inner + "</span>";
  }
  function headerHTML() {
    if (standalone) return '<header class="ek-header"><div class="ek-header-in">' + brand(false) + "</div></header>";
    var li = MENU.map(function (m, i) {
      if (m.items) {
        var open = m.items.some(function (x) { return x.href === here || inSubs(x, here); });
        /* A menu with its own page (href) gets a link plus a small arrow button; the arrow (or hovering) opens the dropdown. */
        var top = m.href ? '<li class="ek-split"><a class="ek-split-a' + (open ? " is-current" : "") + '" href="' + m.href + '">' + esc(m.label) + '</a><button type="button" class="ek-split-btn" aria-expanded="false" aria-controls="ek-drop' + i + '" aria-label="' + esc(m.label) + ' pages"></button>'
          : '<li><button type="button" aria-expanded="false" aria-controls="ek-drop' + i + '"' + (open ? ' class="is-current"' : "") + ">" + esc(m.label) + "</button>";
        return top + '<ul class="ek-drop" id="ek-drop' + i + '">' +
          m.items.map(function (x, j) {
            if (!x.subs) return '<li><a href="' + x.href + '"' + cur(x.href) + ">" + esc(x.label) + "</a></li>";
            var id = "ek-fly" + i + "-" + j;
            return '<li class="ek-has-fly' + (inSubs(x, here) ? " is-current" : "") + '"><div class="ek-fly-row"><a href="' + x.href + '"' + cur(x.href) + ">" + esc(x.label) + "</a>" +
              '<button type="button" class="ek-fly-btn" aria-expanded="false" aria-controls="' + id + '" aria-label="' + esc(x.label) + ' pages"></button></div>' +
              '<ul class="ek-fly" id="' + id + '">' + subLinks(x) + "</ul></li>";
          }).join("") + "</ul></li>";
      }
      return '<li><a href="' + m.href + '"' + cur(m.href) + ">" + esc(m.label) + "</a></li>";
    }).join("");
    return '<header class="ek-header"><div class="ek-header-in">' + brand(true) +
      '<nav aria-label="Main"><ul class="ek-links">' + li + '<li><a class="ek-cta" href="' + CONTACT.href + '"' + cur(CONTACT.href) + ">" + esc(CONTACT.label) + "</a></li><li>" + donateLink("ek-cta is-donate", "website-header") + "</li></ul></nav>" +
      '<div class="ek-head-m">' + donateLink("ek-donate-m", "website-header") + '<button class="ek-burger" type="button" aria-label="Menu" aria-expanded="false" aria-controls="ek-menu"><span></span></button></div></div></header>';
  }
  function menuHTML() {
    if (standalone) return "";
    var li = MENU.map(function (m) {
      if (m.items) return '<li><span class="ek-mlabel">' + esc(m.label) + '</span><ul class="ek-sub">' +
        m.items.map(function (x, j) {
          if (!x.subs) return '<li><a href="' + x.href + '"' + cur(x.href) + ">" + esc(x.label) + "</a></li>";
          var open = x.href === here || inSubs(x, here), id = "ek-msub" + j;
          return '<li class="ek-mgroup' + (open ? " is-open" : "") + '"><div class="ek-mrow"><a href="' + x.href + '"' + cur(x.href) + ">" + esc(x.label) + "</a>" +
            '<button type="button" class="ek-mtoggle" aria-expanded="' + open + '" aria-controls="' + id + '" aria-label="' + esc(x.label) + ' pages"></button></div>' +
            '<ul class="ek-sub2" id="' + id + '">' + subLinks(x) + "</ul></li>";
        }).join("") + "</ul></li>";
      return '<li><a href="' + m.href + '"' + cur(m.href) + ">" + esc(m.label) + "</a></li>";
    }).join("");
    return '<div class="ek-menu" id="ek-menu"><ul>' + li + '</ul>' + donateLink("ek-btn-lg is-donate", "website-menu") + '<a class="ek-btn-lg is-ghost" href="' + CONTACT.href + '">' + esc(CONTACT.label) + "</a></div>";
  }
  function bandHTML() {
    if (standalone || NO_BAND.indexOf(first) > -1) return "";
    return '<section class="ek-band"><div class="ekwp-c ek-band-in"><div><h2>Got a question, an idea, or a problem with how the county works?</h2>' +
      "<p>Send it my way and I\u2019ll get back to you.</p></div>" +
      '<div class="ek-btns"><a class="ek-btn-lg" href="' + CONTACT.href + '">' + esc(CONTACT.label) + "</a>" + (first === "faq" ? "" : '<a class="ek-btn-lg is-ghost" href="/faq">Read the FAQs</a>') + "</div></div></section>";
  }
  function footerHTML() {
    var mail = '<a href="mailto:' + EMAIL + '">' + EMAIL + "</a>";
    if (standalone) return '<footer class="ek-footer"><div class="ek-foot-grid"><div>' + brand(false) + '<p style="margin:16px 0 0">' + mail + "</p></div></div>" +
      '<div class="ek-foot-legal"><span class="ek-paid">' + PAID_FOR + "</span></div></footer>";
    var issues = ISSUES.map(function (x) {
      return '<li><a href="' + x.href + '">' + esc(x.label) + "</a>" + (x.subs ? '<ul class="ek-foot-sub">' + x.subs.map(function (y) { return '<li><a href="' + y.href + '">' + esc(y.label) + "</a></li>"; }).join("") + "</ul>" : "") + "</li>";
    }).join("");
    return '<footer class="ek-footer"><div class="ek-foot-grid">' +
      "<div>" + brand(true) + '<p style="margin:16px 0 0;max-width:340px">Born and raised in Boulder County, running for County Commissioner, District 2.</p><p style="margin:12px 0 0">' + mail + '</p><p style="margin:20px 0 0">' + donateLink("ek-btn-lg is-donate", "website-footer") + "</p></div>" +
      "<div><h4>Issues</h4><ul>" + issues + "</ul></div>" +
      '<div><h4>Campaign</h4><ul><li><a href="/#about">About Eric</a></li><li><a href="/faq">FAQs</a></li><li><a href="' + CONTACT.href + '">' + esc(CONTACT.label) + '</a></li><li><a href="' + donateHref("website-footer") + '">Donate</a></li></ul></div></div>' +
      '<div class="ek-foot-legal"><span class="ek-paid">' + PAID_FOR + "</span><span>\u00a9 " + new Date().getFullYear() + " Eric Kean for Boulder County</span></div></footer>";
  }

  function wireChrome(header, menu) {
    window.EK = { top: function () { return header ? header.offsetHeight : 0; } };
    window.addEventListener("scroll", function () { header.classList.toggle("is-scrolled", window.pageYOffset > 4); }, { passive: true });
    [].forEach.call(header.querySelectorAll(".ek-links > li > button"), function (b) {
      b.addEventListener("click", function (e) {
        e.stopPropagation();
        var li = b.parentNode, open = !li.classList.contains("is-open") || Date.now() - (+li.dataset.hoverAt || 0) < 600; /* a click right after hover-open keeps it open */
        [].forEach.call(header.querySelectorAll(".ek-links > li.is-open"), function (o) { if (o !== li) { o.classList.remove("is-open"); o.querySelector("button").setAttribute("aria-expanded", "false"); } });
        li.classList.toggle("is-open", open); b.setAttribute("aria-expanded", open);
      });
      /* A short delay before closing, so the menu stays open while the mouse crosses the gap or cuts a corner. */
      var li0 = b.parentNode, t0;
      li0.addEventListener("mouseenter", function () { if (!window.matchMedia("(hover:hover)").matches) return; clearTimeout(t0); if (!li0.classList.contains("is-open")) li0.dataset.hoverAt = Date.now(); li0.classList.add("is-open"); b.setAttribute("aria-expanded", "true"); });
      li0.addEventListener("mouseleave", function () {
        if (!window.matchMedia("(hover:hover)").matches) return;
        t0 = setTimeout(function () { li0.classList.remove("is-open"); b.setAttribute("aria-expanded", "false"); [].forEach.call(li0.querySelectorAll(".is-flyopen"), function (o) { o.classList.remove("is-flyopen"); }); }, 350);
      });
    });
    /* Issues fly-outs: hover on a mouse, the arrow button on touch; open to the left, or to the right when there's no room on the left. */
    var hover = window.matchMedia("(hover:hover)");
    function setFly(li, open) {
      if (open) {
        [].forEach.call(li.parentNode.querySelectorAll(".ek-has-fly.is-flyopen"), function (o) { if (o !== li) setFly(o, false); });
        li.classList.remove("fly-right");
        var fly = li.querySelector(".ek-fly");
        li.classList.add("is-flyopen");
        if (fly.getBoundingClientRect().left < 8) li.classList.add("fly-right");
      } else li.classList.remove("is-flyopen");
      li.querySelector(".ek-fly-btn").setAttribute("aria-expanded", open);
    }
    [].forEach.call(header.querySelectorAll(".ek-has-fly"), function (li) {
      li.querySelector(".ek-fly-btn").addEventListener("click", function (e) { e.stopPropagation(); setFly(li, !li.classList.contains("is-flyopen")); });
      var t;
      li.addEventListener("mouseenter", function () { if (!hover.matches) return; clearTimeout(t); setFly(li, true); });
      li.addEventListener("mouseleave", function () { if (!hover.matches) return; t = setTimeout(function () { setFly(li, false); }, 350); });
    });
    [].forEach.call(header.querySelectorAll(".ek-drop"), function (d) { d.addEventListener("click", function (e) { if (!e.target.closest("a")) e.stopPropagation(); }); });
    document.addEventListener("click", function () {
      [].forEach.call(header.querySelectorAll(".ek-has-fly.is-flyopen"), function (li) { setFly(li, false); });
      [].forEach.call(header.querySelectorAll(".ek-links > li.is-open"), function (li) { li.classList.remove("is-open"); li.querySelector("button").setAttribute("aria-expanded", "false"); });
    });
    var burger = header.querySelector(".ek-burger");
    function setMenu(open) {
      menu.classList.toggle("is-open", open); burger.setAttribute("aria-expanded", open);
      document.documentElement.classList.toggle("ek-lock", open);
    }
    if (burger && menu) {
      burger.addEventListener("click", function () { setMenu(!menu.classList.contains("is-open")); });
      menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
      [].forEach.call(menu.querySelectorAll(".ek-mtoggle"), function (t) {
        t.addEventListener("click", function () { var g = t.closest(".ek-mgroup"), open = !g.classList.contains("is-open"); g.classList.toggle("is-open", open); t.setAttribute("aria-expanded", open); });
      });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
      window.addEventListener("resize", function () { if (window.innerWidth >= 900) setMenu(false); });
    }
    /* same-page anchors (like /#about) scroll below the fixed header */
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest('a[href^="/#"],a[href^="#"]');
      if (!a || a.closest(".ekwp-nav")) return;
      var href = a.getAttribute("href"), hash = href.slice(href.indexOf("#"));
      if (href.charAt(0) === "/" && here !== "/") return;
      var t = hash.length > 1 && document.querySelector(hash);
      if (!t) return;
      e.preventDefault();
      window.scrollTo({ top: t.getBoundingClientRect().top + window.pageYOffset - header.offsetHeight - 12, behavior: "smooth" });
      if (history.replaceState) history.replaceState(null, "", hash);
    });
  }

  /* Shared page behavior: "On this page" menu, back-to-top button, FAQ "Open all".
     Pages call EKSections('rootId') from their own script. */
  window.EKSections = function (id) {
    var root = document.getElementById(id);
    if (!root || root.dataset.ready) return; root.dataset.ready = "1";
    function top() { return window.EK ? window.EK.top() : 0; }
    function setTop() { root.style.setProperty("--top", top() + "px"); }
    setTop(); window.addEventListener("resize", setTop);
    var navEl = root.querySelector(".ekwp-nav"), nav = root.querySelector(".ekwp-nav-in");
    var links = [].slice.call(root.querySelectorAll(".ekwp-nav a"));
    var targets = links.map(function (a) { return root.querySelector(a.getAttribute("href")); });
    function navH() { return !navEl || window.innerWidth >= 1024 ? 0 : navEl.offsetHeight; }
    var current = -1, lockUntil = 0;
    function setActive(i) {
      if (i === current) return; current = i;
      links.forEach(function (a, j) { a.classList.toggle("is-active", j === i); if (j === i) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
      var a = links[i];
      if (a && window.innerWidth < 1024 && nav) nav.scrollTo({ left: a.offsetLeft - nav.clientWidth / 2 + a.offsetWidth / 2, behavior: "smooth" });
    }
    links.forEach(function (a, i) {
      a.addEventListener("click", function (e) {
        var t = targets[i]; if (!t) return;
        e.preventDefault();
        if (t.tagName === "DETAILS") t.open = true;
        lockUntil = Date.now() + 1200; setActive(i);
        window.scrollTo({ top: t.getBoundingClientRect().top + window.pageYOffset - top() - navH() - 12, behavior: "smooth" });
        if (history.replaceState) history.replaceState(null, "", a.getAttribute("href"));
      });
    });
    var btt = root.querySelector(".ekwp-top"), ticking = false;
    function onScroll() {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () {
        ticking = false;
        if (links.length) {
          var line = top() + navH() + window.innerHeight * 0.25, idx = -1;
          var atEnd = window.innerHeight + window.pageYOffset >= document.documentElement.scrollHeight - 4;
          for (var i = 0; i < targets.length; i++) {
            var tt = targets[i] && targets[i].getBoundingClientRect().top;
            if (tt <= line || (atEnd && tt < window.innerHeight * 0.85)) idx = i;
          }
          if (Date.now() > lockUntil) setActive(idx);
        }
        if (btt) { var r = root.getBoundingClientRect(); btt.classList.toggle("is-on", r.top < -500 && r.bottom > window.innerHeight * 0.6); }
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    if (btt) btt.addEventListener("click", function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); });
    var faqs = [].slice.call(root.querySelectorAll(".ekwp-faq details")), allBtn = root.querySelector("[data-ek-openall]");
    if (allBtn && faqs.length) {
      var sync = function () { allBtn.textContent = faqs.every(function (d) { return d.open; }) ? "Close all" : "Open all"; };
      allBtn.addEventListener("click", function () { var o = !faqs.every(function (d) { return d.open; }); faqs.forEach(function (d) { d.open = o; }); sync(); });
      faqs.forEach(function (d) { d.addEventListener("toggle", sync); });
    }
    if (location.hash && location.hash.length > 1) {
      var h = root.querySelector(location.hash);
      if (h && h.tagName === "DETAILS") { h.open = true; setTimeout(function () { window.scrollTo(0, h.getBoundingClientRect().top + window.pageYOffset - top() - 12); }, 300); }
    }
  };

  function runScripts(el) {
    [].forEach.call(el.querySelectorAll("script"), function (old) {
      var s = document.createElement("script");
      s.textContent = old.textContent;
      old.parentNode.replaceChild(s, old);
    });
  }

  var pages = [].map.call(mounts, function (el) {
    el.setAttribute("data-ek-loaded", "1");
    return get(el.getAttribute("data-ek-page") + "/content.html");
  });

  Promise.all([get("assets/ek.css")].concat(pages)).then(function (res) {
    var style = document.createElement("style");
    style.id = "ek-css";
    style.textContent = res[0];
    document.head.appendChild(style);
    document.documentElement.classList.add("ek-on");
    /* TEMPORARY (Dec 30, 2026): inside the Squarespace editor, leave the Squarespace header visible so its
       "Edit Site Header" control can be used to rename the site. Remove after the rename. */
    try { if (window.top !== window && window.top.location.pathname.indexOf("/config") === 0) {
      var sh = document.createElement("style"); sh.id = "ek-sqedit";
      sh.textContent = "html.ek-on #header,html.ek-on header.header{display:block!important;position:relative!important;z-index:5}";
      document.head.appendChild(sh);
    } } catch (e) {}

    var wrap = document.getElementById("siteWrapper") || document.body;
    var tmp = document.createElement("div");
    tmp.innerHTML = headerHTML() + '<div class="ek-spacer"></div>' + menuHTML();
    var header = tmp.querySelector(".ek-header"), menu = tmp.querySelector(".ek-menu");
    while (tmp.lastChild) wrap.insertBefore(tmp.lastChild, wrap.firstChild);
    var foot = document.createElement("div");
    foot.innerHTML = bandHTML() + footerHTML();
    while (foot.firstChild) wrap.appendChild(foot.firstChild);
    wireChrome(header, menu);

    /* the Squarespace form on the contact page, if any */
    [].forEach.call(document.querySelectorAll("#page .page-section"), function (sec) {
      var form = sec.querySelector(".sqs-block-form, .form-block, form");
      if (form && !sec.querySelector("[data-ek-page]")) {
        sec.classList.add("ek-formsec");
        var block = form.closest(".fe-block");
        if (block) block.classList.add("ek-formblock");
      }
    });

    [].forEach.call(mounts, function (el, i) {
      var sec = el.closest(".page-section");
      if (sec) sec.classList.add("ek-host");
      el.innerHTML = res[i + 1];
      runScripts(el);
    });

    /* hide the older Squarespace sections and blocks on this page (they still show if this script ever fails) */
    [].forEach.call(document.querySelectorAll("#page .page-section"), function (sec) {
      if (sec.classList.contains("ek-host")) {
        [].forEach.call(sec.querySelectorAll(".fe-block"), function (b) { if (!b.querySelector("[data-ek-page]")) b.classList.add("ek-hide"); });
      } else if (!sec.classList.contains("ek-formsec")) sec.classList.add("ek-hide");
    });
    /* search engines read the page after this script runs: drop the hidden copies so each page has one H1 and no duplicate text */
    [].forEach.call(document.querySelectorAll("#page .ek-hide"), function (el) { el.parentNode.removeChild(el); });

    /* press: op-eds and articles from assets/press.json, shown wherever a page has
       <div data-ek-press="tag1 tag2" data-ek-limit="1" data-ek-min="1"></div> (newest first; hidden until there are data-ek-min items) */
    var pressEls = document.querySelectorAll("[data-ek-press]");
    var pressReady = (pressEls.length || first === "home")
      ? get("assets/press.json").then(JSON.parse).catch(function () { return []; })
      : Promise.resolve([]);
    pressReady.then(function (press) {
      press.sort(function (a, b) { return a.date < b.date ? 1 : -1; });
      [].forEach.call(pressEls, function (el) {
        var want = el.getAttribute("data-ek-press").split(/\s+/);
        var items = press.filter(function (p) { return p.tags.some(function (t) { return want.indexOf(t) > -1; }); });
        var limit = +el.getAttribute("data-ek-limit") || items.length;
        if (items.length < (+el.getAttribute("data-ek-min") || 1)) return;
        el.innerHTML = '<ul class="ekwp-press-list">' + items.slice(0, limit).map(function (p) {
          var d = new Date(p.date + "T12:00:00");
          var when = d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
          return '<li><span class="ekwp-press-meta">' + esc(p.kind) + " · " + esc(p.outlet) + " · " + when + '</span>' +
            '<a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.title) + " ↗</a></li>";
        }).join("") + "</ul>";
        el.hidden = false;
        var wrapSec = el.closest("section[hidden]");
        if (wrapSec) wrapSec.hidden = false;
        var nav = el.getAttribute("data-ek-nav");
        var sec = el.closest("section[id]");
        if (nav && sec) {
          var navIn = document.querySelector(".ekwp-nav-in");
          var before = navIn && navIn.querySelector('a[href="#' + el.getAttribute("data-ek-nav-before") + '"]');
          if (navIn && !navIn.querySelector('a[href="#' + sec.id + '"]')) {
            var a = document.createElement("a"); a.href = "#" + sec.id; a.textContent = nav;
            navIn.insertBefore(a, before || null);
          }
        }
      });

      /* structured data for search engines: who Eric is, what the site is, and what he's written */
      if (first === "home" && !document.getElementById("ek-ld")) {
        var person = { "@type": "Person", "@id": "https://www.ericforboco.com/#eric", "name": "Eric Kean",
          "jobTitle": "Candidate for Boulder County Commissioner, District 2",
          "description": "Born and raised in Boulder County, Eric Kean is running for Boulder County Commissioner, District 2.",
          "url": "https://www.ericforboco.com/", "email": "mailto:" + EMAIL,
          "image": BASE + "assets/share.jpg",
          "homeLocation": { "@type": "Place", "name": "Longmont, Colorado" } };
        var articles = press.map(function (p) {
          var byEric = /opinion|letter|op-ed/i.test(p.kind);
          var a = { "@type": byEric ? "OpinionNewsArticle" : "NewsArticle", "headline": p.title, "url": p.url, "datePublished": p.date,
            "publisher": { "@type": "NewsMediaOrganization", "name": p.outlet } };
          a[byEric ? "author" : "about"] = { "@id": "https://www.ericforboco.com/#eric" };
          return a;
        });
        var ld = document.createElement("script");
        ld.type = "application/ld+json";
        ld.id = "ek-ld";
        ld.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": [person,
          { "@type": "WebSite", "@id": "https://www.ericforboco.com/#site", "url": "https://www.ericforboco.com/",
            "name": "Eric Kean for Boulder County Commissioner", "publisher": { "@id": "https://www.ericforboco.com/#eric" } }].concat(articles) });
        document.head.appendChild(ld);
      }
      /* every other page: what the page is, where it sits on the site, and its FAQs */
      if (first !== "home" && !document.getElementById("ek-ld")) try {
        var SITE = "https://www.ericforboco.com";
        var path = location.pathname.replace(/\/+$/, "") || "/";
        var pageUrl = SITE + path;
        var h1 = document.querySelector(".ekwp h1");
        var pageName = (h1 ? h1.textContent : document.title.split(" \u2014 ")[0]).replace(/\s+/g, " ").trim();
        var md = document.querySelector('meta[name="description"]');
        var crumbs = [{ name: "Home", url: SITE + "/" }];
        ISSUES.forEach(function (x) { if (inSubs(x, path)) crumbs.push({ name: x.label, url: SITE + x.href }); });
        crumbs.push({ name: pageName, url: pageUrl });
        var graph = [
          { "@type": "WebPage", "@id": pageUrl + "#page", "url": pageUrl, "name": document.title, "inLanguage": "en-US",
            "description": md ? md.content : undefined,
            "isPartOf": { "@type": "WebSite", "@id": SITE + "/#site", "url": SITE + "/", "name": "Eric Kean for Boulder County Commissioner" },
            "about": { "@type": "Person", "@id": SITE + "/#eric", "name": "Eric Kean",
              "jobTitle": "Candidate for Boulder County Commissioner, District 2", "url": SITE + "/" },
            "author": { "@id": SITE + "/#eric" },
            "breadcrumb": { "@id": pageUrl + "#crumbs" } },
          { "@type": "BreadcrumbList", "@id": pageUrl + "#crumbs", "itemListElement": crumbs.map(function (c, i) {
            return { "@type": "ListItem", "position": i + 1, "name": c.name, "item": c.url }; }) }];
        var qa = [].map.call(document.querySelectorAll(".ekwp-faq details"), function (d) {
          var q = d.querySelector("summary"), a = d.querySelector(".a") || d;
          var text = (a.textContent || "").replace(/\[\d+\]/g, "").replace(/\s+/g, " ").trim();
          return q && text ? { "@type": "Question", "name": q.textContent.trim(), "acceptedAnswer": { "@type": "Answer", "text": text } } : null;
        }).filter(Boolean);
        if (qa.length) graph.push({ "@type": "FAQPage", "@id": pageUrl + "#faq", "url": pageUrl, "isPartOf": { "@id": pageUrl + "#page" }, "mainEntity": qa });
        var ld2 = document.createElement("script");
        ld2.type = "application/ld+json";
        ld2.id = "ek-ld";
        ld2.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
        document.head.appendChild(ld2);
      } catch (e) { /* structured data is optional */ }
    });

    /* arriving at /#about from another page: land below the header */
    if (location.hash && location.hash.length > 1) {
      var t = document.querySelector(location.hash);
      if (t && t.tagName !== "DETAILS") setTimeout(function () { window.scrollTo(0, t.getBoundingClientRect().top + window.pageYOffset - header.offsetHeight - 12); }, 150);
    }
  }).catch(function () {
    [].forEach.call(mounts, function (el) {
      el.innerHTML = '<p style="padding:2rem;text-align:center">This section didn\u2019t load. Please refresh the page.</p>';
    });
  });
})(0);
