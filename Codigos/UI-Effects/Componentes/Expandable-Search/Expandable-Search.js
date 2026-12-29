// Expandable Search • <div data-expandable-search><button>Abrir</button><input type="search" aria-label="Buscar"></div>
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
    const [button, panel] = items;
    if (!panel) return;
    panel.hidden = true;
    button.setAttribute("aria-expanded", "false");
    function toggle() {
      panel.hidden = !panel.hidden;
      button.setAttribute("aria-expanded", !panel.hidden);
      if (!panel.hidden) {
        panel.style.transformOrigin = "top left";
        animate(
          panel,
          { transform: ["scaleX(0)", "scale(1)"], opacity: [0, 1] },
          320,
        );
        panel.focus();
      } else button.focus();
    }
    button.addEventListener("click", toggle);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !panel.hidden) toggle();
    });
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-expandable-search]")) {
      const mounted = Symbol.for("syntex.Expandable-Search");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
