// Parallax • <div data-parallax><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
(() => {
  "use strict";
  function init(el) {
    const items = Array.from(el.children);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function update() {
      const box = el.getBoundingClientRect(),
        p = Math.max(
          0,
          Math.min(1, (innerHeight - box.top) / (innerHeight + box.height)),
        );
      if (!reduce)
        items.forEach(
          (a, i) =>
            (a.style.translate = "0 " + (p - 0.5) * (i + 1) * 25 + "px"),
        );
    }
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-parallax]")) {
      const mounted = Symbol.for("syntex.Parallax");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
