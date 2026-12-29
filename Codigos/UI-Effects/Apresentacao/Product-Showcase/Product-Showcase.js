// Product Showcase • <div data-product-showcase><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
(() => {
  "use strict";
  function init(el) {
    const items = Array.from(el.children);
    function animate(node, frames, duration = 540, options = {}) {
      if (!reduce)
        return node.animate(frames, {
          duration,
          easing: "ease-out",
          ...options,
        });
    }
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((x) => x.isIntersecting)) {
        observer.disconnect();
        items.forEach((a, i) =>
          animate(
            a,
            { translate: ["0 30px", "0 0"], scale: [0.88, 1], opacity: [0, 1] },
            700,
            { delay: i * 100, fill: "backwards" },
          ),
        );
      }
    });
    observer.observe(el);
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-product-showcase]")) {
      const mounted = Symbol.for("syntex.Product-Showcase");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
