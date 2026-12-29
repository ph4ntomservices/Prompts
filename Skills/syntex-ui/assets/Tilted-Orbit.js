// Tilted Orbit • <div data-tilted-orbit role="status" aria-label="Carregando"></div>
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
    el.style.transform = "perspective(200px) rotateX(60deg) rotateY(-15deg)";
    for (let i = 0; i < 5; i++) {
      const dot = make(
        "span",
        "position:absolute;top:4px;width:10px;height:10px;border-radius:50%;background:currentColor;transform-origin:5px 36px;rotate:" +
          72 * i +
          "deg",
      );
      animate(dot, { transform: ["rotate(0deg)", "rotate(360deg)"] }, 1700, {
        iterations: Infinity,
        easing: "linear",
      });
    }
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-tilted-orbit]")) {
      const mounted = Symbol.for("syntex.Tilted-Orbit");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
