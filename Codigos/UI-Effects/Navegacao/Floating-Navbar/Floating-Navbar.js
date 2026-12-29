// Floating Glass Navbar • <div data-floating-navbar><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
(() => {
  "use strict";
  function init(el) {
    Object.assign(el.style, {
      backdropFilter: "blur(16px) saturate(155%)",
      background: "linear-gradient(135deg,#ffffff50,#ffffff12)",
      boxShadow: "inset 0 1px 2px #fffa,0 10px 28px #0002",
      borderRadius: "18px",
    });
    Object.assign(el.style, {
      position: "sticky",
      top: "12px",
      zIndex: 10,
      marginInline: "auto",
      width: "fit-content",
      padding: "12px 24px",
    });
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-floating-navbar]")) {
      const mounted = Symbol.for("syntex.Floating-Navbar");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
