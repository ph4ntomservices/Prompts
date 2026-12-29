// Spring Slider Tooltip • <div data-spring-slider-tooltip><input type="range" aria-label="Valor"></div>
(() => {
  "use strict";
  function init(el) {
    const items = Array.from(el.children);
    function make(tag, css) {
      const node = document.createElement(tag);
      node.style.cssText = css;
      el.append(node);
      return node;
    }
    if (getComputedStyle(el).position === "static")
      el.style.position = "relative";
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const slider = items[0],
      tip = make(
        "output",
        "position:absolute;top:-1.5em;transform:translateX(-50%);transition:" +
          (reduce ? "none" : "left .25s cubic-bezier(.2,1.7,.4,1)"),
      );
    slider.style.width = "100%";
    slider.oninput = () => {
      tip.value = slider.value;
      tip.style.left =
        (100 * (slider.value - slider.min)) /
          ((slider.max || 100) - slider.min) +
        "%";
    };
    slider.oninput();
  }
  function mount() {
    for (const el of document.querySelectorAll(
      "[data-spring-slider-tooltip]",
    )) {
      const mounted = Symbol.for("syntex.Spring-Slider-Tooltip");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
