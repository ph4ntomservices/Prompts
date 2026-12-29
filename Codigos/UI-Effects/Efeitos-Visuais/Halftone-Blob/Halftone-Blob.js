// Halftone Blob • <div data-halftone-blob role="status" aria-label="Carregando"></div>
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
    const blob = make(
      "span",
      "width:100%;height:100%;border-radius:50%;background:radial-gradient(currentColor 2px,transparent 3px) 0 0/7px 7px",
    );
    animate(
      blob,
      { borderRadius: ["30% 70%", "65% 35%"], rotate: ["0deg", "90deg"] },
      1700,
      { iterations: Infinity, direction: "alternate" },
    );
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-halftone-blob]")) {
      const mounted = Symbol.for("syntex.Halftone-Blob");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
