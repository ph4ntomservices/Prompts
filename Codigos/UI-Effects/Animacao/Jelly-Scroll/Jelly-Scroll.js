// Jelly Scroll • <div data-jelly-scroll><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
(() => {
  "use strict";
  function init(el) {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    let last = scrollY,
      timer;
    window.addEventListener(
      "scroll",
      () => {
        el.style.transform =
          "skewY(" +
          Math.max(-5, Math.min(5, (scrollY - last) * 0.11)) +
          "deg)";
        last = scrollY;
        clearTimeout(timer);
        timer = setTimeout(() => (el.style.transform = ""), 95);
      },
      { passive: true },
    );
    el.style.transition = "transform .16s";
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-jelly-scroll]")) {
      const mounted = Symbol.for("syntex.Jelly-Scroll");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
