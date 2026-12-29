// Smooth Scrolling • <html data-smooth-scrolling>
(() => {
  "use strict";
  function init(el) {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.style.scrollBehavior = reduce ? "auto" : "smooth";
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-smooth-scrolling]")) {
      const mounted = Symbol.for("syntex.Smooth-Scrolling");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
