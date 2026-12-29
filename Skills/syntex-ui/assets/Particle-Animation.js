// Particle Animation • <div data-particle-animation><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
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
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const c = make(
      "canvas",
      "position:absolute;inset:0;width:100%;height:100%;pointer-events:none",
    );
    c.width = 800;
    c.height = 400;
    const ctx = c.getContext("2d");
    ctx.fillStyle = getComputedStyle(el).color;
    function wave(t) {
      ctx.clearRect(0, 0, 800, 400);
      for (let i = 0; i < 200; i++) {
        let x = (i % 50) * 16,
          y =
            200 +
            65 * Math.sin(x / 100 + t / 900 + i / 50) +
            Math.floor(i / 50) * 19;
        ctx.beginPath();
        ctx.arc(x, y, 1 + (i % 3), 0, 7);
        ctx.fill();
      }
      if (!reduce && el.isConnected) requestAnimationFrame(wave);
    }
    wave(0);
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-particle-animation]")) {
      const mounted = Symbol.for("syntex.Particle-Animation");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
