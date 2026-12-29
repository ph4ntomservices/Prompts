// Liquid Glass Theme Toggle • <button type="button" data-liquid-glass-theme-toggle aria-label="Alternar"></button>
// O script altera color-scheme na raiz. Use cores de sistema ou light-dark() no tema.
(() => {
  "use strict";
  function init(el) {
    function make(tag, css) {
      const node = document.createElement(tag);
      node.style.cssText = css;
      el.append(node);
      return node;
    }
    const knob = make(
      "span",
      "display:inline-block;width:18px;height:18px;background:currentColor;border-radius:50%;vertical-align:middle",
    );
    Object.assign(el.style, {
      width: "52px",
      padding: "4px",
      textAlign: "left",
      borderRadius: "24px",
    });
    function render(on) {
      el.setAttribute("aria-pressed", String(on));
      knob.style.translate = on ? "20px" : "0";
      el.style.backgroundColor = on ? "#22c98c" : "#999";
      document.documentElement.style.colorScheme = on ? "dark" : "light";
      knob.style.background = "transparent";
      knob.textContent = on ? "☾" : "☀";
      Object.assign(el.style, {
        backdropFilter: "blur(16px) saturate(155%)",
        background: "linear-gradient(135deg,#ffffff50,#ffffff12)",
        boxShadow: "inset 0 1px 2px #fffa,0 10px 28px #0002",
        borderRadius: "18px",
      });
    }
    render(el.getAttribute("aria-pressed") === "true");
    el.addEventListener("click", () =>
      render(el.getAttribute("aria-pressed") !== "true"),
    );
  }
  function mount() {
    for (const el of document.querySelectorAll(
      "[data-liquid-glass-theme-toggle]",
    )) {
      const mounted = Symbol.for("syntex.Liquid-Glass-Theme-Toggle");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
