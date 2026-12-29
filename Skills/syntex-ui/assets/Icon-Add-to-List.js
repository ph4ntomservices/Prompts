// Icon Add to List • <button type="button" data-icon-add-to-list aria-label="Icon Add to List"></button>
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
    const svg = make("span", "display:inline-flex;vertical-align:middle");
    svg.innerHTML =
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path/></svg>';
    const path = svg.querySelector("path");
    function render(active) {
      path.setAttribute("d", active ? "M4 12L10 18L20 6" : "M12 4V20 M4 12H20");
    }
    render(false);
    let timer;
    function success() {
      clearTimeout(timer);
      render(true);
      animate(svg, { scale: [0.5, 1.2, 1] }, 300);
      timer = setTimeout(() => render(false), 1600);
    }
    el.addEventListener("complete", success);
    el.addEventListener("click", () =>
      animate(svg, { translate: ["0 0", "0 -2px", "0 0"] }, 300),
    );
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-icon-add-to-list]")) {
      const mounted = Symbol.for("syntex.Icon-Add-to-List");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
