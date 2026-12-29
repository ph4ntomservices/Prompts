// Skeleton Sweep • <div data-skeleton-sweep aria-busy="true">Conteúdo</div>
// Mude aria-busy para false quando os dados chegarem.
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
    const layer = make(
      "span",
      "position:absolute;inset:0;background:linear-gradient(110deg,#999 35%,#ddd,#999 65%) 0 0/300% 100%;border-radius:inherit;pointer-events:none",
    );
    animate(layer, { backgroundPosition: ["100% 0", "0% 0"] }, 1400, {
      iterations: Infinity,
    });
    function update() {
      const busy = el.getAttribute("aria-busy") === "true";
      layer.hidden = !busy;
      if (!busy) animate(el, { opacity: [0.4, 1] });
    }
    new MutationObserver(update).observe(el, {
      attributes: true,
      attributeFilter: ["aria-busy"],
    });
    update();
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-skeleton-sweep]")) {
      const mounted = Symbol.for("syntex.Skeleton-Sweep");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
