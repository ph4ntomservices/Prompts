// Hourglass Flip • <div data-hourglass-flip role="status" aria-label="Carregando"></div>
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
    const glass = make(
      "span",
      "width:40px;height:56px;background:linear-gradient(transparent 48%,currentColor 50%) 0 100%/100% 200%;clip-path:polygon(0 0,100% 0,52% 50%,100% 100%,0 100%,48% 50%)",
    );
    animate(
      glass,
      {
        rotate: ["0deg", "0deg", "180deg"],
        backgroundPosition: ["0 100%", "0 50%", "0 100%"],
        offset: [0, 0.75, 1],
      },
      1800,
      { iterations: Infinity },
    );
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-hourglass-flip]")) {
      const mounted = Symbol.for("syntex.Hourglass-Flip");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
