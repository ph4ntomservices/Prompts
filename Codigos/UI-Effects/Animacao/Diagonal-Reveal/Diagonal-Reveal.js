// Diagonal Reveal • <div data-diagonal-reveal><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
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
        animate(
          el,
          {
            clipPath: [
              "polygon(0 0,0 0,0 0,0 0)",
              "polygon(0 0,200% 0,0 200%,0 200%)",
            ],
          },
          900,
        );
      }
    });
    observer.observe(el);
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-diagonal-reveal]")) {
      const mounted = Symbol.for("syntex.Diagonal-Reveal");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
