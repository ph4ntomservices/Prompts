// Kinetic Typography • <div data-kinetic-typography><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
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
      {
        letterSpacing: ["0em", ".09em"],
        transform: ["skewX(-5deg)", "skewX(5deg)"],
      },
      2000,
      { iterations: Infinity, direction: "alternate" },
    );
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-kinetic-typography]")) {
      const mounted = Symbol.for("syntex.Kinetic-Typography");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
