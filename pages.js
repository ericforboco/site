/* ericforboco.com: page starter for pages set up through Squarespace page header code injection
   (no Code Block needed). In a page's Settings > Advanced > Page Header Code Injection:
   <script defer src="https://ericforboco.github.io/site/pages.js" data-page="NAME"></script>
   It adds the <div data-ek-page="NAME"> mount to the page, then starts loader.js as usual.
   Newer Squarespace pages (no #sections, content in .page-regions) can redraw #page while they load,
   which drops or swaps out the mount. For the first 15 seconds this puts our own section back if it goes missing. */
(function () {
  var me = document.currentScript;
  var name = me && me.getAttribute("data-page");
  if (!name) return;
  var sel = '[data-ek-page="' + name + '"]';
  var sec = null;
  function host() {
    return document.querySelector("#sections") || document.querySelector("#page") || document.querySelector("main") || document.body;
  }
  function place() {
    var h = host();
    if (sec) { h.insertBefore(sec, h.firstChild); return; }
    sec = document.createElement("section");
    sec.className = "page-section ek-host";
    var mount = document.createElement("div");
    mount.setAttribute("data-ek-page", name);
    sec.appendChild(mount);
    h.insertBefore(sec, h.firstChild);
  }
  function go() {
    if (!document.querySelector(sel)) place();
    var s = document.createElement("script");
    s.src = "https://ericforboco.github.io/site/loader.js";
    document.body.appendChild(s);
    var n = 0, t = setInterval(function () {
      n++;
      if (sec && !sec.isConnected) {
        var m = document.querySelector(sel), mine = sec.querySelector(sel);
        if (m && (m.hasAttribute("data-ek-loaded") || !mine.hasAttribute("data-ek-loaded"))) {
          /* a copy is on the page and it is at least as far along as ours: keep it */
          sec = m.closest(".ek-host") || m.parentNode;
        } else {
          /* ours was taken out (or swapped for an empty copy): put the original, with its content, back */
          if (m) { var x = m.closest(".ek-host") || m; x.parentNode.removeChild(x); }
          place();
        }
      }
      if (n > 60) clearInterval(t);
    }, 250);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go);
  else go();
})();
