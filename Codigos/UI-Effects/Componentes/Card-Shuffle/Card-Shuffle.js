// Card Shuffle • <div data-card-shuffle role="status" aria-label="Carregando"></div>
(() => {
  "use strict";
  function init(el) {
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
    Object.assign(el.style, {
      display: "inline-flex",
      width: "80px",
      height: "80px",
      alignItems: "center",
      justifyContent: "center",
      gap: "4px",
    });
    for (let i = 0; i < 3; i++) {
      const card = make(
        "span",
        "position:absolute;background:Canvas;border:2px solid;width:36px;height:50px;border-radius:5px;rotate:" +
          (i - 1) * 12 +
          "deg",
      );
      animate(
        card,
        { translate: ["0 0", "32px -8px", "0 0"], zIndex: [3, 1, 1] },
        2100,
        { iterations: Infinity, delay: -i * 700 },
      );
    }
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-card-shuffle]")) {
      const mounted = Symbol.for("syntex.Card-Shuffle");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
