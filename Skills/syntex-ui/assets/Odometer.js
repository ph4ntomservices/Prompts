// Odometer • <strong data-odometer>1234</strong>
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
    function animate(node, frames, duration = 540, options = {}) {
      if (!reduce)
        return node.animate(frames, {
          duration,
          easing: "ease-out",
          ...options,
        });
    }
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (items.length || reduce) return;
    const original = el.textContent;
    el.textContent = "";
    for (const c of original) {
      const digit = make(
        "span",
        "display:inline-block;overflow:hidden;height:1em;line-height:1;font-variant-numeric:tabular-nums",
      );
      const strip = document.createElement("span");
      strip.style.display = "block";
      digit.append(strip);
      strip.textContent = c;
      if (/[0-9]/.test(c)) {
        strip.style.whiteSpace = "pre";
        strip.textContent = Array.from({ length: +c + 1 }, (_, i) => i).join(
          "\n",
        );
        strip.style.translate = "0 -" + c + "em";
        animate(strip, { translate: ["0 0", strip.style.translate] }, 900);
      }
    }
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-odometer]")) {
      const mounted = Symbol.for("syntex.Odometer");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
