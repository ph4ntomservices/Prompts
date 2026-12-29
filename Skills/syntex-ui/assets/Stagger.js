// Stagger • <div data-stagger><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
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
        items.forEach((item, i) =>
          animate(
            item,
            { opacity: [0, 1], translate: ["0 20px", "0 0"] },
            460,
            { delay: Math.min(i * 65, 350), fill: "backwards" },
          ),
        );
      }
    });
    observer.observe(el);
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-stagger]")) {
      const mounted = Symbol.for("syntex.Stagger");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
