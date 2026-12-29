// Hold to Confirm • <button type="button" data-hold-to-confirm>Confirmar</button>
// Escute o evento confirm para executar a ação após um segundo de pressão.
(() => {
  "use strict";
  function init(el) {
    function animate(node, frames, duration = 540, options = {}) {
      if (!reduce)
        return node.animate(frames, {
          duration,
          easing: "ease-out",
          ...options,
        });
    }
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer, progress;
    function cancel() {
      clearTimeout(timer);
      progress?.cancel();
    }
    function begin() {
      cancel();
      progress = el.animate({ backgroundSize: ["0% 100%", "100% 100%"] }, 1000);
      timer = setTimeout(() => {
        cancel();
        el.dispatchEvent(new CustomEvent("confirm", { bubbles: true }));
      }, 1000);
    }
    el.style.backgroundImage = "linear-gradient(#21c88477,#21c88477)";
    el.style.backgroundRepeat = "no-repeat";
    el.style.backgroundSize = "0% 100%";
    el.onpointerdown = (e) => {
      if (e.button === 0) begin();
    };
    for (const type of [
      "pointerup",
      "pointerleave",
      "pointercancel",
      "blur",
      "keyup",
    ])
      el.addEventListener(type, cancel);
    el.onkeydown = (e) => {
      if ([" ", "Enter"].includes(e.key) && !e.repeat) {
        e.preventDefault();
        begin();
      }
    };
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-hold-to-confirm]")) {
      const mounted = Symbol.for("syntex.Hold-to-Confirm");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
