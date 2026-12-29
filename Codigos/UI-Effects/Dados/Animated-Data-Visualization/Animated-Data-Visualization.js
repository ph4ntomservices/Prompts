// Animated Data Visualization • <div data-animated-data-visualization><span data-value="65">65%</span><span data-value="90">90%</span></div>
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
        items.forEach((a) => {
          a.style.display = "block";
          a.style.width =
            Math.max(0, Math.min(100, Number(a.dataset.value))) + "%";
          a.style.borderBottom = "6px solid currentColor";
          a.style.transformOrigin = "left";
          animate(a, { scale: ["0 1", "1 1"] }, 800);
        });
      }
    });
    observer.observe(el);
  }
  function mount() {
    for (const el of document.querySelectorAll(
      "[data-animated-data-visualization]",
    )) {
      const mounted = Symbol.for("syntex.Animated-Data-Visualization");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
