// Sliding Tabs • <div data-sliding-tabs><button>A</button><button>B</button></div>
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
    if (getComputedStyle(el).position === "static")
      el.style.position = "relative";
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const line = make(
      "span",
      "position:absolute;height:3px;bottom:0;left:0;background:currentColor;transition:" +
        (reduce ? "none" : "all .3s"),
    );
    function select(a) {
      items.forEach((x) => {
        x.setAttribute("aria-selected", x === a);
        const panel = document.getElementById(x.getAttribute("aria-controls"));
        if (panel) panel.hidden = x !== a;
      });
      line.style.width = a.offsetWidth + "px";
      line.style.left = a.offsetLeft + "px";
    }
    items.forEach((a) => a.addEventListener("click", () => select(a)));
    if (items.length) select(items[0]);
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-sliding-tabs]")) {
      const mounted = Symbol.for("syntex.Sliding-Tabs");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
