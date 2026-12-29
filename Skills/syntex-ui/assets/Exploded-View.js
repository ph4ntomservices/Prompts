// Exploded View • <div data-exploded-view><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
// Use elementos HTML separados para as peças. Esta versão usa transformações CSS 3D.
(() => {
  "use strict";
  function init(el) {
    const items = Array.from(el.children);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let open = false;
    el.style.transformStyle = "preserve-3d";
    el.style.perspective = "700px";
    el.addEventListener("click", () => {
      open = !open;
      items.forEach((a, i) => {
        a.style.transition = reduce ? "none" : "transform .6s";
        const d = i - (items.length - 1) / 2;
        a.style.transform = open
          ? "translate3d(" +
            d * 30 +
            "px," +
            d * 40 +
            "px," +
            d * 65 +
            "px) rotateY(22deg)"
          : "";
      });
    });
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-exploded-view]")) {
      const mounted = Symbol.for("syntex.Exploded-View");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
