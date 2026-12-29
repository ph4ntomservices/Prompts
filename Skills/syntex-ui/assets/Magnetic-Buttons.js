// Magnetic Buttons • <div data-magnetic-buttons><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
(() => {
  "use strict";
  function init(el) {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.addEventListener("pointermove", (event) => {
      const b = el.getBoundingClientRect(),
        x = (event.clientX - b.left) / b.width - 0.5,
        y = (event.clientY - b.top) / b.height - 0.5;
      if (!reduce && event.pointerType !== "touch")
        el.style.translate = x * 14 + "px " + y * 12 + "px";
    });
    el.addEventListener("pointerleave", () => {
      el.style.translate = "";
    });
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-magnetic-buttons]")) {
      const mounted = Symbol.for("syntex.Magnetic-Buttons");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
