// Button Morph Progress • <button data-button-morph-progress aria-busy="true">Enviar</button>
// Mude aria-busy para false ao concluir.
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
    const bar = make(
      "span",
      "position:absolute;bottom:0;left:0;height:4px;background:currentColor;width:40%",
    );
    animate(bar, { translate: ["0 0", "150% 0"] }, 700, {
      iterations: Infinity,
      direction: "alternate",
    });
    function update() {
      const busy = el.getAttribute("aria-busy") === "true";
      bar.hidden = !busy;
      el.style.borderRadius = busy ? "32px" : "";
      animate(el, { scale: [".85 1", "1 1"] }, 300);
    }
    new MutationObserver(update).observe(el, {
      attributes: true,
      attributeFilter: ["aria-busy"],
    });
    update();
  }
  function mount() {
    for (const el of document.querySelectorAll(
      "[data-button-morph-progress]",
    )) {
      const mounted = Symbol.for("syntex.Button-Morph-Progress");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
