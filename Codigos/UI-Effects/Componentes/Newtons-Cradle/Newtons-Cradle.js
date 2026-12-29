// Newton’s Cradle • <div data-newtons-cradle role="status" aria-label="Carregando"></div>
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
    Object.assign(el.style, {
      display: "inline-flex",
      width: "80px",
      height: "80px",
      alignItems: "center",
      justifyContent: "center",
      gap: "4px",
    });
    el.style.gap = "0";
    for (let i = 0; i < 5; i++) {
      const ball = make(
        "span",
        "width:13px;height:13px;border-radius:50%;background:currentColor;transform-origin:50% -40px;margin-top:40px",
      );
      if (i === 0 || i === 4)
        animate(
          ball,
          { rotate: ["0deg", i ? "-35deg" : "35deg", "0deg", "0deg", "0deg"] },
          1200,
          { iterations: Infinity, delay: i ? -600 : 0 },
        );
    }
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-newtons-cradle]")) {
      const mounted = Symbol.for("syntex.Newtons-Cradle");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
