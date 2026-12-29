// Grid Ripple • <div data-grid-ripple role="status" aria-label="Carregando"></div>
(() => {
  "use strict";
  function init(el) {
    function make(tag, css) {
      const node = document.createElement(tag);
      node.style.cssText = css;
      el.append(node);
      return node;
    }
    function animate(node, frames, duration = 540, options = {}) {
      if (!reduce)
        return node.animate(frames, {
          duration,
          easing: "ease-out",
          ...options,
        });
    }
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    Object.assign(el.style, {
      display: "inline-flex",
      width: "80px",
      height: "80px",
      alignItems: "center",
      justifyContent: "center",
      gap: "4px",
    });
    el.style.display = "grid";
    el.style.gridTemplateColumns = "repeat(4,10px)";
    el.style.alignContent = "center";
    for (let i = 0; i < 16; i++) {
      const dot = make(
        "span",
        "background:currentColor;width:10px;height:10px;border-radius:50%",
      );
      animate(dot, { scale: [0.45, 1, 0.45], opacity: [0.3, 1, 0.3] }, 1050, {
        iterations: Infinity,
        delay: ((i % 4) + Math.floor(i / 4)) * 110,
      });
    }
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-grid-ripple]")) {
      const mounted = Symbol.for("syntex.Grid-Ripple");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
