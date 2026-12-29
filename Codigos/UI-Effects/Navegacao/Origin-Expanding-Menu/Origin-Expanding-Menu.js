// Origin Expanding Menu • <div data-origin-expanding-menu><button>Abrir</button><nav tabindex="-1">Menu</nav></div>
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
          { transform: ["scale(.1)", "scale(1)"], opacity: [0, 1] },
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
    for (const el of document.querySelectorAll(
      "[data-origin-expanding-menu]",
    )) {
      const mounted = Symbol.for("syntex.Origin-Expanding-Menu");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
