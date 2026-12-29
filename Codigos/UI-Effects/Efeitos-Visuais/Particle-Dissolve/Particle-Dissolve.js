// Particle Dissolve • <button data-particle-dissolve><span>SYNTEX</span></button>
(() => {
  "use strict";
  function init(el) {
    const items = Array.from(el.children);
    function make(tag, css) {
      const node = document.createElement(tag);
      node.style.cssText = css;
      el.append(node);
      return node;
    }
    if (getComputedStyle(el).position === "static")
      el.style.position = "relative";
    function animate(node, frames, duration = 540, options = {}) {
      if (!reduce)
        return node.animate(frames, {
          duration,
          easing: "ease-out",
          ...options,
        });
    }
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = items[0];
    if (!target || reduce) return;
    el.addEventListener("click", () => {
      animate(target, { opacity: [1, 0, 0, 1] }, 1600);
      for (let i = 0; i < 80; i++) {
        const dot = make(
          "span",
          "position:absolute;width:4px;height:4px;background:currentColor;pointer-events:none;left:" +
            Math.random() * 100 +
            "%;top:" +
            Math.random() * 100 +
            "%",
        );
        const shift =
          (Math.random() - 0.5) * 160 + "px " + -Math.random() * 110 + "px";
        animate(
          dot,
          { translate: ["0 0", shift, "0 0"], opacity: [0, 1, 0] },
          1600,
        ).onfinish = () => dot.remove();
      }
    });
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-particle-dissolve]")) {
      const mounted = Symbol.for("syntex.Particle-Dissolve");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
