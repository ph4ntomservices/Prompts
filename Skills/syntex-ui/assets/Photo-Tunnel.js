// Photo Tunnel • <div data-photo-tunnel><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
(() => {
  "use strict";
  function init(el) {
    const items = Array.from(el.children);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function update() {
      const box = el.getBoundingClientRect(),
        p = Math.max(
          0,
          Math.min(1, (innerHeight - box.top) / (innerHeight + box.height)),
        );
      if (reduce) return;
      el.style.perspective = "600px";
      el.style.display = "grid";
      items.forEach((a, i) => {
        const d = p * (items.length - 1) - i;
        a.style.gridArea = "1/1";
        a.style.transform =
          "translate3d(" +
          Math.cos(i * 2) * 70 +
          "px," +
          Math.sin(i * 2) * 50 +
          "px," +
          d * 320 +
          "px)";
        a.style.opacity = Math.max(0, 1 - Math.abs(d) * 0.34);
      });
    }
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-photo-tunnel]")) {
      const mounted = Symbol.for("syntex.Photo-Tunnel");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
