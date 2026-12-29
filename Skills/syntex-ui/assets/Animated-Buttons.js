// Animated Buttons • <button data-animated-buttons>Salvar</button>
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
    el.addEventListener("pointerenter", () =>
      animate(el, { translate: ["0 0", "0 -3px", "0 0"] }),
    );
    el.addEventListener("click", () => {
      animate(el, { scale: [1, 0.91, 1.05, 1] }, 320);
    });
    new MutationObserver(() => {
      animate(el, { scale: [1, 0.91, 1.05, 1] }, 320);
    }).observe(el, { attributes: true, attributeFilter: ["aria-busy"] });
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-animated-buttons]")) {
      const mounted = Symbol.for("syntex.Animated-Buttons");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
