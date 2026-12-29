// Chromatic Aberration • <div data-chromatic-aberration><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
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
    const play = () =>
      animate(el, {
        filter: [
          "none",
          "drop-shadow(-4px 0 red) drop-shadow(4px 0 cyan)",
          "none",
        ],
      });
    play();
    el.addEventListener("transition-in", play);
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-chromatic-aberration]")) {
      const mounted = Symbol.for("syntex.Chromatic-Aberration");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
