// Microinteractions • <div data-microinteractions><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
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
    el.addEventListener("click", () => {
      animate(el, { scale: [1, 0.91, 1.05, 1] }, 320);
    });
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-microinteractions]")) {
      const mounted = Symbol.for("syntex.Microinteractions");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
