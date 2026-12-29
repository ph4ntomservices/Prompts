// Layered Composition • <div data-layered-composition><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
(() => {
  "use strict";
  function init(el) {
    const items = Array.from(el.children);
    el.style.display = "grid";
    items.forEach((a, i) => {
      a.style.gridArea = "1/1";
      a.style.translate = i * 12 + "px " + i * 8 + "px";
      a.style.zIndex = i + 1;
    });
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-layered-composition]")) {
      const mounted = Symbol.for("syntex.Layered-Composition");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
