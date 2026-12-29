// Floating Elements • <div data-floating-elements><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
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
    animate(el, { translate: ["0 -6px", "0 6px"] }, 2500, {
      iterations: Infinity,
      direction: "alternate",
    });
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-floating-elements]")) {
      const mounted = Symbol.for("syntex.Floating-Elements");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
