// Path Animation • <div data-path-animation><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
(() => {
  "use strict";
  function init(el) {
    function animate(node, frames, duration = 540, options = {}) {
      if (!reduce)
        return node.animate(frames, {
          duration,
          easing: "ease-out",
          ...options,
        });
    }
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.style.offsetPath =
      'path("' + (el.dataset.path || "M 0 40 Q 140 -40 280 40") + '")';
    animate(el, { offsetDistance: ["0%", "100%"] }, 4200, {
      iterations: Infinity,
      direction: "alternate",
    });
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-path-animation]")) {
      const mounted = Symbol.for("syntex.Path-Animation");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
