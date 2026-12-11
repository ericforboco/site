/* ericforboco.com: page starter for pages set up through Squarespace page header code injection
   (no Code Block needed). In a page's Settings > Advanced > Page Header Code Injection:
   <script defer src="https://ericforboco.github.io/site/pages.js" data-page="NAME"></script>
   It adds the <div data-ek-page="NAME"> mount to the page, then starts loader.js as usual. */
(function () {
  var me = document.currentScript;
  var name = me && me.getAttribute("data-page");
  if (!name) return;
  function go() {
    if (document.querySelector('[data-ek-page="' + name + '"]')) return;
    var host = document.querySelector("#sections") || document.querySelector("#page") || document.querySelector("main") || document.body;
    var sec = document.createElement("section");
    sec.className = "page-section ek-host";
    var mount = document.createElement("div");
    mount.setAttribute("data-ek-page", name);
    sec.appendChild(mount);
    host.insertBefore(sec, host.firstChild);
    var s = document.createElement("script");
    s.src = "https://ericforboco.github.io/site/loader.js";
    document.body.appendChild(s);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go);
  else go();
})();
