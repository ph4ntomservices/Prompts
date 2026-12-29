// Text Scramble • <h2 data-text-scramble>SYNTEX</h2>
(() => {
  "use strict";
  function init(el) {
    const items = Array.from(el.children);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || items.length) return;
    const original = el.textContent;
    let n = 0;
    const timer = setInterval(() => {
      el.textContent = Array.from(original, (c, i) =>
        i < n || /\s/.test(c)
          ? c
          : String.fromCharCode(65 + Math.random() * 26),
      ).join("");
      if (n++ >= original.length || !el.isConnected) {
        clearInterval(timer);
        el.textContent = original;
      }
    }, 35);
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-text-scramble]")) {
      const mounted = Symbol.for("syntex.Text-Scramble");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
