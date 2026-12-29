// Interactive Background • <div data-interactive-background><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
(() => {
  "use strict";
  function init(el) {
    el.addEventListener("pointermove", (event) => {
      const b = el.getBoundingClientRect(),
        x = (event.clientX - b.left) / b.width - 0.5,
        y = (event.clientY - b.top) / b.height - 0.5;
      el.style.backgroundImage =
        "radial-gradient(circle at " +
        (50 + x * 100) +
        "% " +
        (50 + y * 100) +
        "%,#42d6ff66,transparent 50%)";
    });
    el.addEventListener("pointerleave", () => {
      el.style.backgroundImage = "";
    });
  }
  function mount() {
    for (const el of document.querySelectorAll(
      "[data-interactive-background]",
    )) {
      const mounted = Symbol.for("syntex.Interactive-Background");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
