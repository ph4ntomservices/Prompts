// Scroll Road Journey • <div data-scroll-road-journey><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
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
            (a.style.transform =
              "perspective(600px) rotateX(48deg) translateZ(" +
              (p * 350 - i * 100) +
              "px)"),
        );
    }
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-scroll-road-journey]")) {
      const mounted = Symbol.for("syntex.Scroll-Road-Journey");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
