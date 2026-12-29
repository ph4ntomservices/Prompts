// Check Morph • <div data-check-morph role="status" aria-label="Carregando"></div>
// Após a operação real concluir com sucesso, use elemento.dispatchEvent(new Event('complete')).
(() => {
  "use strict";
  function init(el) {
    function make(tag, css) {
      const node = document.createElement(tag);
      node.style.cssText = css;
      el.append(node);
      return node;
    }
    function animate(node, frames, duration = 540, options = {}) {
      if (!reduce)
        return node.animate(frames, {
          duration,
          easing: "ease-out",
          ...options,
        });
    }
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    Object.assign(el.style, {
      display: "inline-flex",
      width: "80px",
      height: "80px",
      alignItems: "center",
      justifyContent: "center",
      gap: "4px",
    });
    const circle = make(
      "span",
      "width:32px;height:32px;border:3px solid;border-radius:50%",
    );
    el.addEventListener("complete", () => {
      circle.style =
        "width:16px;height:32px;border:solid currentColor;border-width:0 4px 4px 0;rotate:45deg";
      animate(circle, { borderRadius: ["50%", "0%"], scale: [0.5, 1] }, 450);
    });
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-check-morph]")) {
      const mounted = Symbol.for("syntex.Check-Morph");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
