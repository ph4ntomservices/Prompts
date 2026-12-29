// Holographic Effect • <div data-holographic-effect><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
(() => {
  "use strict";
  function init(el) {
    el.addEventListener("pointermove", (event) => {
      const b = el.getBoundingClientRect(),
        x = (event.clientX - b.left) / b.width - 0.5,
        y = (event.clientY - b.top) / b.height - 0.5;
      el.style.backgroundImage =
        "linear-gradient(" +
        (x * 180 + 90) +
        "deg,#87ffff55,#ff77de88,#faff8888,#93c5fd77)";
    });
    el.addEventListener("pointerleave", () => {});
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-holographic-effect]")) {
      const mounted = Symbol.for("syntex.Holographic-Effect");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
