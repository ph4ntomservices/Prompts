// Image Comparison Slider • <div data-image-comparison><img src="antes.jpg" alt="Antes"><img src="depois.jpg" alt="Depois"></div>
(() => {
  "use strict";
  function init(el) {
    const items = Array.from(el.children);
    function make(tag, css) {
      const node = document.createElement(tag);
      node.style.cssText = css;
      el.append(node);
      return node;
    }
    if (items.length < 2) return;
    el.style.display = "grid";
    items.forEach((a) => {
      a.style.gridArea = "1/1";
      a.style.width = "100%";
    });
    const range = make("input", "width:100%;grid-area:2/1");
    range.type = "range";
    range.setAttribute("aria-label", "Comparação");
    range.oninput = () =>
      (items[1].style.clipPath = "inset(0 " + (100 - range.value) + "% 0 0)");
    range.oninput();
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-image-comparison]")) {
      const mounted = Symbol.for("syntex.Image-Comparison");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
