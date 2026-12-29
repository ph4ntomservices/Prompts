// Gravity Physics Page • <div data-gravity-physics-page style="height:300px"><span>●</span><span>◆</span></div>
(() => {
  "use strict";
  function init(el) {
    const items = Array.from(el.children);
    if (getComputedStyle(el).position === "static")
      el.style.position = "relative";
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    el.style.overflow = "hidden";
    const bodies = items.map((a) => {
      const body = { a, x: a.offsetLeft, y: a.offsetTop, v: 0 };
      a.style = "position:absolute;left:0;top:0;touch-action:none";
      a.onpointerdown = (e) => {
        a.setPointerCapture(e.pointerId);
        body.drag = true;
      };
      a.onlostpointercapture = () => (body.drag = false);
      a.onpointermove = (e) => {
        if (body.drag) {
          body.x += e.movementX;
          body.y += e.movementY;
          body.v = 0;
        }
      };
      return body;
    });
    function step() {
      for (const b of bodies) {
        const { a } = b;
        b.x = Math.max(0, Math.min(b.x, el.clientWidth - a.offsetWidth));
        if (!b.drag) {
          let floor = el.clientHeight - a.offsetHeight;
          for (const o of bodies)
            if (
              o !== b &&
              b.y + a.offsetHeight <= o.y + 1 &&
              b.x < o.x + o.a.offsetWidth &&
              b.x + a.offsetWidth > o.x
            )
              floor = Math.min(floor, o.y - a.offsetHeight);
          b.y += b.v += 0.35;
          if (b.y >= floor) {
            b.y = floor;
            b.v *= -0.58;
          }
        }
        a.style.translate = b.x + "px " + b.y + "px";
      }
      if (el.isConnected) requestAnimationFrame(step);
    }
    step();
  }
  function mount() {
    for (const el of document.querySelectorAll("[data-gravity-physics-page]")) {
      const mounted = Symbol.for("syntex.Gravity-Physics-Page");
      if (el[mounted]) continue;
      el[mounted] = true;
      init(el);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
