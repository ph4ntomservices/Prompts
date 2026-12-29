// Bloom • <div data-bloom><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
// Aplique a uma camada emissiva isolada. Esta versão usa filtros CSS.
(() => {
  "use strict";
  function init(el) {
    el.style.filter =
      "drop-shadow(0 0 4px currentColor) drop-shadow(0 0 16px color-mix(in srgb,currentColor 45%,transparent))";
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-bloom]")) {
      const mounted = Symbol.for("syntex.Bloom");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
