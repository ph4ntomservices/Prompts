// Pixel Grid • <div data-pixel-grid><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
(() => {
  "use strict";
  function init(el) {
    el.style.backgroundImage =
      "linear-gradient(#0003 1px,transparent 1px),linear-gradient(90deg,#0003 1px,transparent 1px),radial-gradient(circle,currentColor 1px,transparent 2px)";
    el.style.backgroundSize = "16px 16px";
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-pixel-grid]")) {
      const mounted = Symbol.for("syntex.Pixel-Grid");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
