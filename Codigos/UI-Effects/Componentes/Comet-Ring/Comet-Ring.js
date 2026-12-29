// Comet Ring • <div data-comet-ring role="status" aria-label="Carregando"></div>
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
    const ring = make(
      "span",
      "width:60px;height:60px;background:conic-gradient(transparent,currentColor);border-radius:50%;mask:radial-gradient(transparent 56%,black 58%)",
    );
    animate(ring, { rotate: ["0deg", "360deg"] }, 900, {
      iterations: Infinity,
      easing: "linear",
    });
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-comet-ring]")) {
      const mounted = Symbol.for("syntex.Comet-Ring");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
