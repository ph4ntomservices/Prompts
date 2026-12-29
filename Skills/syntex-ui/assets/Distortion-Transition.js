// Distortion Transition • <div data-distortion-transition><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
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
        filter: ["blur(6px)", "blur(0)"],
        transform: ["skewX(16deg) scaleY(.5)", "none"],
      });
    play();
    el.addEventListener("transition-in", play);
  }
  function mount() {
    for (const el of document.querySelectorAll(
      "[data-distortion-transition]",
    )) {
      const mounted = Symbol.for("syntex.Distortion-Transition");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
