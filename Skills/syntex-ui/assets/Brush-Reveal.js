// Brush Reveal • <button data-brush-reveal><img src="foto.jpg" alt="Foto"></button>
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
    if (!items.length) return;
    const c = make(
      "canvas",
      "position:absolute;inset:0;width:100%;height:100%;pointer-events:none",
    );
    c.width = 800;
    c.height = 500;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#184372";
    ctx.fillRect(0, 0, 800, 500);
    ctx.strokeStyle = "#ffffff50";
    for (let i = 0; i < 800; i += 25) {
      ctx.strokeRect(i, 0, 25, 500);
      ctx.strokeRect(0, i, 800, 25);
    }
    ctx.globalCompositeOperation = "destination-out";
    el.onpointermove = (e) => {
      const r = el.getBoundingClientRect();
      ctx.beginPath();
      ctx.arc(
        ((e.clientX - r.left) * 800) / r.width,
        ((e.clientY - r.top) * 500) / r.height,
        65,
        0,
        7,
      );
      ctx.fill();
    };
    el.addEventListener("click", () => c.remove(), { once: true });
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-brush-reveal]")) {
      const mounted = Symbol.for("syntex.Brush-Reveal");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
