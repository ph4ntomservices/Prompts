// Letter Portal • <div data-letter-portal><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
(() => {
  "use strict";
  function init(el) {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function update() {
      const box = el.getBoundingClientRect(),
        p = Math.max(
          0,
          Math.min(1, (innerHeight - box.top) / (innerHeight + box.height)),
        );
      if (reduce) return;
      const mask =
        'url("data:image/svg+xml,' +
        encodeURIComponent(
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text x="50" y="85" text-anchor="middle" font-size="100" font-family="sans-serif" font-weight="900">I</text></svg>',
        ) +
        '")';
      el.style.mask =
        mask + " center / " + (100 + 1100 * p * p) + "% auto no-repeat";
    }
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-letter-portal]")) {
      const mounted = Symbol.for("syntex.Letter-Portal");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
