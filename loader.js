/* ericforboco.com: tiny starter that Squarespace Code Blocks load.
   It always pulls the newest site code (assets/ek.js), so edits go live without waiting on browser caches. */
(function () {
  if (window.__ekBoot) return; window.__ekBoot = 1;
  var s = document.createElement("script");
  s.src = "https://ericforboco.github.io/site/assets/ek.js?v=" + Date.now();
  document.head.appendChild(s);
})();
