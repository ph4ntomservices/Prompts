// Icon Show to Hide • <button type="button" data-icon-visibility-toggle aria-label="Icon Show to Hide"></button>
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
        active
          ? "M2 12Q12 24 22 12 M5 15L3 18 M12 18V21 M19 15L21 18"
          : "M2 12Q12 -3 22 12Q12 27 2 12Z M9 12A3 3 0 1 0 15 12A3 3 0 1 0 9 12",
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
    for (const el of document.querySelectorAll(
      "[data-icon-visibility-toggle]",
    )) {
      const mounted = Symbol.for("syntex.Icon-Visibility-Toggle");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
