// Icon Menu to Close • <button type="button" data-icon-menu-close aria-label="Icon Menu to Close"></button>
(() => {
  "use strict";
  function init(el) {
    function make(tag, css) {
      const node = document.createElement(tag);
      node.style.cssText = css;
      el.append(node);
      return node;
    }
    function animate(node, frames, duration = 540, options = {}) {
      if (!reduce)
        return node.animate(frames, {
          duration,
          easing: "ease-out",
          ...options,
        });
    }
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const svg = make("span", "display:inline-flex;vertical-align:middle");
    svg.innerHTML =
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path/></svg>';
    const path = svg.querySelector("path");
    function render(active) {
      path.setAttribute(
        "d",
        active ? "M5 5L19 19 M5 19L19 5" : "M3 5H21 M3 12H21 M3 19H21",
      );
    }
    render(false);
    let active = false;
    el.addEventListener("click", () => {
      active = !active;
      el.setAttribute("aria-pressed", active);
      render(active);
      animate(svg, { scale: [0.65, 1.12, 1] }, 300);
    });
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-icon-menu-close]")) {
      const mounted = Symbol.for("syntex.Icon-Menu-Close");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
