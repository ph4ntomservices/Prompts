// Liquid Heart • <button data-liquid-heart aria-label="Curtir"></button>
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
    const heart = make(
      "span",
      "font-size:2em;color:transparent;background:linear-gradient(#fe3264,#fe3264) bottom/100% 0% no-repeat;background-clip:text;-webkit-text-stroke:1px #fe3264",
    );
    heart.textContent = "♥";
    el.onclick = () => {
      const on = el.getAttribute("aria-pressed") !== "true";
      el.setAttribute("aria-pressed", on);
      heart.style.backgroundSize = on ? "100% 100%" : "100% 0%";
      animate(
        heart,
        {
          backgroundSize: on
            ? ["100% 0%", "100% 75%", "100% 55%", "100% 100%"]
            : ["100% 100%", "100% 0%"],
        },
        600,
      );
    };
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-liquid-heart]")) {
      const mounted = Symbol.for("syntex.Liquid-Heart");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
