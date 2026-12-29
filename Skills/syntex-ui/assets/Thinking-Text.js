// Thinking Text • <span data-thinking-text>Pensando…</span>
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
    el.style.background =
      "linear-gradient(100deg,#888 35%,#eee,#888 65%) 0 0/300% 100%";
    el.style.backgroundClip = "text";
    el.style.color = "transparent";
    animate(el, { backgroundPosition: ["100% 0", "0% 0"] }, 1800, {
      iterations: Infinity,
    });
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-thinking-text]")) {
      const mounted = Symbol.for("syntex.Thinking-Text");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
