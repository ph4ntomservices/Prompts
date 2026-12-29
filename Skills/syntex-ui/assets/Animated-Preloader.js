// Animated Preloader • <div data-animated-preloader>SYNTEX</div>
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
    const hide = () => {
      animate(el, { opacity: [1, 0] }, 300);
      setTimeout(() => (el.hidden = true), reduce ? 0 : 300);
    };
    if (document.readyState === "complete") hide();
    else window.addEventListener("load", hide, { once: true });
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-animated-preloader]")) {
      const mounted = Symbol.for("syntex.Animated-Preloader");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
