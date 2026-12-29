// Volumetric Clouds • <div data-volumetric-clouds><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
(() => {
  "use strict";
  function init(el) {
    function make(tag, css) {
      const node = document.createElement(tag);
      node.style.cssText = css;
      el.append(node);
      return node;
    }
    if (getComputedStyle(el).position === "static")
      el.style.position = "relative";
    function animate(node, frames, duration = 540, options = {}) {
      if (!reduce)
        return node.animate(frames, {
          duration,
          easing: "ease-out",
          ...options,
        });
    }
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    for (let i = 0; i < 7; i++) {
      const cloud = make(
        "span",
        "position:absolute;width:46%;height:55%;border-radius:50%;background:radial-gradient(ellipse,#fff9,transparent 70%);pointer-events:none;filter:blur(8px);left:" +
          i * 9 +
          "%;top:" +
          (i % 3) * 15 +
          "%",
      );
      animate(
        cloud,
        { translate: ["-18% 0", "14% 10%"], scale: [0.9, 1.2] },
        5400 + i * 600,
        { iterations: Infinity, direction: "alternate" },
      );
    }
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-volumetric-clouds]")) {
      const mounted = Symbol.for("syntex.Volumetric-Clouds");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
