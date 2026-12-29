// Bento Grid • <div data-bento-grid><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
(() => {
  "use strict";
  function init(el) {
    const items = Array.from(el.children);
    Object.assign(el.style, {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,180px),1fr))",
      gap: "16px",
      gridAutoFlow: "dense",
    });
    if (items.length) items[0].style.gridRow = "span 2";
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-bento-grid]")) {
      const mounted = Symbol.for("syntex.Bento-Grid");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
