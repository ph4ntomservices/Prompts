// Liquid Fill • <div data-liquid-fill role="status" aria-label="Carregando"></div>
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
    el.style.overflow = "hidden";
    el.style.border = "2px solid";
    el.style.borderRadius = "50%";
    const water = make(
      "span",
      "position:absolute;top:40%;width:160%;height:160%;background:currentColor;border-radius:43%",
    );
    animate(
      water,
      { rotate: ["0deg", "360deg"], top: ["70%", "15%", "70%"] },
      3500,
      { iterations: Infinity, easing: "linear" },
    );
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-liquid-fill]")) {
      const mounted = Symbol.for("syntex.Liquid-Fill");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
