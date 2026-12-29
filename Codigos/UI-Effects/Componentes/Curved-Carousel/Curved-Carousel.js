// Curved Carousel • <div data-curved-carousel><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
(() => {
  "use strict";
  function init(el) {
    const items = Array.from(el.children);
    Object.assign(el.style, {
      display: "flex",
      overflowX: "auto",
      paddingBlock: "40px",
      gap: "1rem",
      scrollSnapType: "x mandatory",
    });
    function curve() {
      const b = el.getBoundingClientRect();
      items.forEach((a) => {
        a.style.flex = "0 0 40%";
        a.style.scrollSnapAlign = "center";
        const r = a.getBoundingClientRect(),
          x = Math.max(
            -1,
            Math.min(1, ((r.left + r.width / 2 - b.left) / b.width) * 2 - 1),
          );
        a.style.transform =
          "translateY(" + x * x * 30 + "px) rotate(" + x * 9 + "deg)";
      });
    }
    el.addEventListener("scroll", curve);
    curve();
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-curved-carousel]")) {
      const mounted = Symbol.for("syntex.Curved-Carousel");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
