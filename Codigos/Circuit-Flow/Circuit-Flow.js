// Circuit Flow • <div data-circuit-flow><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
(() => {
  "use strict";
  function init(el) {
    const items = Array.from(el.children);
    if (getComputedStyle(el).position === "static")
      el.style.position = "relative";
    function animate(node, frames, duration = 540, options = {}) {
      if (!reduce)
        return node.animate(frames, {
          duration,
          easing: "ease-out",
          ...options,
        });
    }
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.style =
      "position:absolute;inset:0;width:100%;height:100%;pointer-events:none";
    el.prepend(svg);
    function wire() {
      svg.replaceChildren();
      let b = el.getBoundingClientRect(),
        prev;
      for (const a of items) {
        let r = a.getBoundingClientRect(),
          x = r.left - b.left + r.width / 2,
          y = r.top - b.top + r.height / 2;
        if (prev) {
          const path = document.createElementNS(svg.namespaceURI, "path");
          path.setAttribute(
            "d",
            "M" +
              prev.x +
              " " +
              prev.y +
              " H" +
              (prev.x + x) / 2 +
              " V" +
              y +
              " H" +
              x,
          );
          path.style = "stroke:currentColor;fill:none;opacity:.25";
          svg.append(path);
          const pulse = path.cloneNode();
          pulse.style.opacity = 1;
          pulse.style.strokeDasharray = "20 " + path.getTotalLength();
          svg.append(pulse);
          animate(
            pulse,
            { strokeDashoffset: [20, -path.getTotalLength()] },
            1900,
            { iterations: Infinity, easing: "linear" },
          );
        }
        prev = { x, y };
      }
    }
    new ResizeObserver(wire).observe(el);
    wire();
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-circuit-flow]")) {
      const mounted = Symbol.for("syntex.Circuit-Flow");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
