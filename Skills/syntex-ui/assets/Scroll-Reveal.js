// Scroll Reveal • <div data-scroll-reveal><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
(() => {
  "use strict";
  function init(el) {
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
        animate(el, { opacity: [0, 1], translate: ["0 28px", "0 0"] });
      }
    });
    observer.observe(el);
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-scroll-reveal]")) {
      const mounted = Symbol.for("syntex.Scroll-Reveal");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
