// Animated Mesh Gradients • <div data-mesh-gradients><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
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
    el.style.backgroundImage =
      "radial-gradient(ellipse at 35% 40%,#946aff,transparent 45%),radial-gradient(ellipse at 65% 60%,#33dec9,transparent 50%)";
    el.style.backgroundSize = "180% 180%";
    animate(el, { backgroundPosition: ["0% 0%", "100% 100%"] }, 7000, {
      iterations: Infinity,
      direction: "alternate",
    });
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-mesh-gradients]")) {
      const mounted = Symbol.for("syntex.Mesh-Gradients");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
