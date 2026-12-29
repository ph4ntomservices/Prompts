// 3D Cards • <div data-3d-cards><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
(() => {
  "use strict";
  function init(el) {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.addEventListener("pointermove", (event) => {
      const b = el.getBoundingClientRect(),
        x = (event.clientX - b.left) / b.width - 0.5,
        y = (event.clientY - b.top) / b.height - 0.5;
      if (!reduce)
        el.style.transform =
          "perspective(700px) rotateX(" +
          -y * 20 +
          "deg) rotateY(" +
          x * 20 +
          "deg)";
    });
    el.addEventListener("pointerleave", () => {
      el.style.transform = "";
    });
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-3d-cards]")) {
      const mounted = Symbol.for("syntex.3D-Cards");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
