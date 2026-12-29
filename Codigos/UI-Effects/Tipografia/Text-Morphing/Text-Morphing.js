// Text Morphing • <div data-text-morphing><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
(() => {
  "use strict";
  function init(el) {
    const items = Array.from(el.children);
    function animate(node, frames, duration = 540, options = {}) {
      if (!reduce)
        return node.animate(frames, {
          duration,
          easing: "ease-out",
          ...options,
        });
    }
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !items.length) return;
    let i = 0;
    function change() {
      items.forEach((a, j) => (a.hidden = i !== j));
      animate(items[i], { filter: ["blur(10px)", "blur(0)"], opacity: [0, 1] });
      i = (i + 1) % items.length;
      if (el.isConnected) setTimeout(change, 2400);
    }
    change();
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-text-morphing]")) {
      const mounted = Symbol.for("syntex.Text-Morphing");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
