(function () {
  "use strict";
  var KEY = "vpic-theme";
  var mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  function stored() { try { var t = localStorage.getItem(KEY); return t === "light" || t === "dark" ? t : null; } catch (e) { return null; } }
  function system() { return mq && mq.matches ? "dark" : "light"; }
  function paint(t) {
    document.documentElement.setAttribute("data-theme", t);
    document.querySelectorAll(".theme-toggle").forEach(function (b) {
      b.textContent = t === "dark" ? "☀ Light" : "☾ Dark";
      b.setAttribute("aria-pressed", t === "dark" ? "true" : "false");
    });
  }
  function set(t, persist) { paint(t); if (persist) { try { localStorage.setItem(KEY, t); } catch (e) {} } }
  function init() {
    set(stored() || system(), false);
    document.querySelectorAll(".theme-toggle").forEach(function (b) {
      b.addEventListener("click", function () { set(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark", true); });
    });
    window.addEventListener("storage", function (e) { if (e.key === KEY && (e.newValue === "light" || e.newValue === "dark")) paint(e.newValue); });
    if (mq && mq.addEventListener) mq.addEventListener("change", function () { if (!stored()) paint(system()); });
    var inp = document.getElementById("table-filter");
    var table = document.querySelector(".prose table");
    if (inp && table) {
      var rows = Array.prototype.slice.call(table.querySelectorAll("tbody tr"));
      inp.addEventListener("input", function () {
        var q = inp.value.trim().toLowerCase();
        rows.forEach(function (r) { r.style.display = !q || r.textContent.toLowerCase().indexOf(q) >= 0 ? "" : "none"; });
      });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();