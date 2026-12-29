// Neon Glow • <div data-neon-glow><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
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
    animate(
      el,
      { boxShadow: ["0 0 4px currentColor", "0 0 20px currentColor"] },
      2000,
      { iterations: Infinity, direction: "alternate" },
    );
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-neon-glow]")) {
      const mounted = Symbol.for("syntex.Neon-Glow");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
