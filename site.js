// Loaded in <head> without defer, so the theme is set before first paint.
(function () {
  var root = document.documentElement;
  var system = window.matchMedia("(prefers-color-scheme: dark)");

  function saved() {
    try { return localStorage.getItem("theme"); } catch (e) { return null; }
  }
  function apply() {
    root.dataset.theme = saved() || (system.matches ? "dark" : "light");
  }
  apply();
  system.addEventListener("change", apply);

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelector(".theme-toggle").addEventListener("click", function () {
      var next = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch (e) {}
    });

    var clock = document.querySelector(".clock");
    var format = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      weekday: "short", month: "short", day: "numeric",
      hour: "numeric", minute: "2-digit", timeZoneName: "short"
    });
    function tick() {
      var now = new Date();
      clock.textContent = format.format(now).toLowerCase();
      clock.dateTime = now.toISOString();
      setTimeout(tick, 60000 - (now.getTime() % 60000) + 50);
    }
    tick();
  });
})();
