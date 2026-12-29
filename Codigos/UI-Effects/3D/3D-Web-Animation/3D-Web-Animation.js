// 3D Web Animation • <div data-3d-web-animation><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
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
    const cube = make(
      "div",
      "margin:50px auto;width:96px;height:96px;transform-style:preserve-3d;transform:rotateX(-25deg) rotateY(30deg)",
    );
    for (let i = 0; i < 6; i++)
      cube.append(
        Object.assign(document.createElement("div"), {
          style:
            "position:absolute;inset:0;border:1px solid currentColor;background:color-mix(in srgb,currentColor 18%,transparent);transform:rotate" +
            (i < 4 ? "Y(" + 90 * i : "X(" + (i === 4 ? 90 : -90)) +
            "deg) translateZ(48px)",
        }),
      );
    animate(
      cube,
      {
        transform: [
          "rotateX(-25deg) rotateY(30deg)",
          "rotateX(335deg) rotateY(390deg)",
        ],
      },
      9500,
      { iterations: Infinity, easing: "linear" },
    );
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-3d-web-animation]")) {
      const mounted = Symbol.for("syntex.3D-Web-Animation");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
