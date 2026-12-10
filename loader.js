/* Loads a page's content from this repository into a Squarespace Code Block.
   Squarespace block:  <div data-ek-page="wildfire"></div>
                       <script src="https://ericforboco.github.io/site/loader.js"></script> */
(function () {
  var base = "https://ericforboco.github.io/site/";
  var mounts = document.querySelectorAll("[data-ek-page]:not([data-ek-loaded])");
  Array.prototype.forEach.call(mounts, function (el) {
    el.setAttribute("data-ek-loaded", "1");
    var name = el.getAttribute("data-ek-page");
    fetch(base + name + "/content.html?v=" + Date.now(), { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (html) {
        el.innerHTML = html;
        // innerHTML doesn't run scripts; re-create them so they execute
        Array.prototype.forEach.call(el.querySelectorAll("script"), function (old) {
          var s = document.createElement("script");
          s.textContent = old.textContent;
          old.parentNode.replaceChild(s, old);
        });
      })
      .catch(function () {
        el.innerHTML = '<p style="padding:2rem;text-align:center">This section didn’t load. Please refresh the page.</p>';
      });
  });
})();
