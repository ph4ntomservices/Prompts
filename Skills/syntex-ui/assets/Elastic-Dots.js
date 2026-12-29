// Elastic Dots • <div data-elastic-dots role="status" aria-label="Carregando"></div>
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
    for (let i = 0; i < 3; i++) {
      const dot = make(
        "span",
        "background:currentColor;width:12px;height:12px;border-radius:50%",
      );
      animate(
        dot,
        {
          translate: ["0 0", "0 -18px", "0 0"],
          scale: ["1.2 .8", ".9 1.1", "1 1"],
        },
        1050,
        { iterations: Infinity, delay: i * 120 },
      );
    }
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-elastic-dots]")) {
      const mounted = Symbol.for("syntex.Elastic-Dots");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
