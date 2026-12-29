// Infinity Trace • <div data-infinity-trace role="status" aria-label="Carregando"></div>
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
    Object.assign(el.style, {
      display: "inline-flex",
      width: "80px",
      height: "80px",
      alignItems: "center",
      justifyContent: "center",
      gap: "4px",
    });
    el.innerHTML =
      '<svg viewBox="0 0 100 50"><path d="M50 25 C0 -40 -10 90 50 25 S110 90 50 25" fill="none" stroke="currentColor" stroke-width="5" pathLength="100" stroke-dasharray="35 65"/></svg>';
    animate(el.querySelector("path"), { strokeDashoffset: [0, -100] }, 1500, {
      iterations: Infinity,
      easing: "linear",
    });
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-infinity-trace]")) {
      const mounted = Symbol.for("syntex.Infinity-Trace");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
