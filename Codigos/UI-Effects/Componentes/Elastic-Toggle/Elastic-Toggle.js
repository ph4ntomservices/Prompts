// Elastic Toggle • <button type="button" data-elastic-toggle aria-label="Alternar"></button>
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
    const knob = make(
      "span",
      "display:inline-block;width:18px;height:18px;background:currentColor;border-radius:50%;vertical-align:middle",
    );
    Object.assign(el.style, {
      width: "52px",
      padding: "4px",
      textAlign: "left",
      borderRadius: "24px",
    });
    function render(on) {
      el.setAttribute("aria-pressed", String(on));
      knob.style.translate = on ? "20px" : "0";
      el.style.backgroundColor = on ? "#22c98c" : "#999";
      animate(knob, { scale: ["1.6 .7", ".8 1.15", "1 1"] }, 370);
    }
    render(el.getAttribute("aria-pressed") === "true");
    el.addEventListener("click", () =>
      render(el.getAttribute("aria-pressed") !== "true"),
    );
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-elastic-toggle]")) {
      const mounted = Symbol.for("syntex.Elastic-Toggle");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
