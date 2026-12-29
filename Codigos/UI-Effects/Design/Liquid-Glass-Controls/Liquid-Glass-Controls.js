// Liquid Glass Controls • <div data-liquid-glass-controls><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
(() => {
  "use strict";
  function init(el) {
    Object.assign(el.style, {
      backdropFilter: "blur(16px) saturate(155%)",
      background: "linear-gradient(135deg,#ffffff50,#ffffff12)",
      boxShadow: "inset 0 1px 2px #fffa,0 10px 28px #0002",
      borderRadius: "18px",
    });
    el.addEventListener("pointermove", (event) => {
      const b = el.getBoundingClientRect(),
        x = (event.clientX - b.left) / b.width - 0.5,
        y = (event.clientY - b.top) / b.height - 0.5;
      el.style.backgroundImage =
        "radial-gradient(circle at " +
        (x + 0.5) * 100 +
        "% " +
        (y + 0.5) * 100 +
        "%,#fff9,transparent 45%)";
    });
    el.addEventListener("pointerleave", () => {});
  }
  function mount() {
    for (const el of document.querySelectorAll(
      "[data-liquid-glass-controls]",
    )) {
      const mounted = Symbol.for("syntex.Liquid-Glass-Controls");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
