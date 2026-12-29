// Icon Refresh Spin • <button type="button" data-icon-refresh-spin aria-label="Icon Refresh Spin"></button>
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
          ? "M20 9A8 8 0 1 0 19 17 M15 9H21V3"
          : "M20 9A8 8 0 1 0 19 17 M15 9H21V3",
      );
    }
    render(false);
    el.addEventListener("click", () =>
      animate(svg, { rotate: ["0deg", "360deg"] }, 700),
    );
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-icon-refresh-spin]")) {
      const mounted = Symbol.for("syntex.Icon-Refresh-Spin");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
