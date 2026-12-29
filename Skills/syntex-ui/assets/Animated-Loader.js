// Animated Loader • <div data-animated-loader role="status">Carregando </div>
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
    const ring = make(
      "span",
      "display:inline-block;width:1em;height:1em;border:3px solid;border-right-color:transparent;border-radius:50%",
    );
    animate(ring, { rotate: ["0deg", "360deg"] }, 800, {
      iterations: Infinity,
      easing: "linear",
    });
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-animated-loader]")) {
      const mounted = Symbol.for("syntex.Animated-Loader");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
