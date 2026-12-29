// Flavor Spin • <div data-flavor-spin><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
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
      items.forEach((a, i) => {
        a.hidden =
          i !== Math.min(items.length - 1, Math.floor(p * items.length));
        if (!reduce)
          a.style.transform = "perspective(800px) rotateY(" + p * 360 + "deg)";
      });
    }
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-flavor-spin]")) {
      const mounted = Symbol.for("syntex.Flavor-Spin");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
