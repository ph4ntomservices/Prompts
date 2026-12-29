// Page Transitions • <div data-page-transitions><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
// Para repetir, use elemento.dispatchEvent(new Event('transition-in')).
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
    window.addEventListener("pageshow", () =>
      animate(el, { opacity: [0, 1], translate: ["0 12px", "0 0"] }),
    );
    el.addEventListener("transition-in", () =>
      animate(el, { opacity: [0, 1] }),
    );
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-page-transitions]")) {
      const mounted = Symbol.for("syntex.Page-Transitions");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
