// Glassmorphism • <div data-glassmorphism><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
(() => {
  "use strict";
  function init(el) {
    Object.assign(el.style, {
      backdropFilter: "blur(16px) saturate(155%)",
      background: "linear-gradient(135deg,#ffffff50,#ffffff12)",
      boxShadow: "inset 0 1px 2px #fffa,0 10px 28px #0002",
      borderRadius: "18px",
    });
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-glassmorphism]")) {
      const mounted = Symbol.for("syntex.Glassmorphism");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
