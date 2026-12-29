// Morphing • <div data-morphing><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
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
    animate(
      el,
      { borderRadius: ["8% 52%", "50% 18%"], rotate: ["0deg", "12deg"] },
      2000,
      { iterations: Infinity, direction: "alternate" },
    );
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-morphing]")) {
      const mounted = Symbol.for("syntex.Morphing");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
