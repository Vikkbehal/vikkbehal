import React, { useEffect, useRef } from "react";

const CELL = 20; // grid spacing in px
const TRAVEL = 0.05; // total shift: 5% of the window, edge to edge
const HOVER_ALPHA = 0.22;
// Boxes don't react while the pointer is over content sitting on the grid.
const CONTENT = ".frame, .topbar, .panel, .toolbar, .comment, .studyNav";

// The studio's background: a line grid that drifts against the pointer and
// whose boxes pop as the pointer passes over them.
const GridBackground = ({ dark }) => {
  const ref = useRef(null);
  const redraw = useRef(() => {});

  useEffect(() => {
    const el = ref.current;
    const ctx = el.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const offset = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    const boxes = new Map(); // "column,row" -> highlight level, 0 to 1
    let pointer = null;
    let frame = 0;
    let last = 0;

    const draw = (time) => {
      frame = 0;
      // Time since the last frame, capped so a pause doesn't cause a jump.
      const dt = last ? Math.min(time - last, 50) : 16;
      last = time;

      const ease = 1 - Math.exp(-dt / 140);
      offset.x += (target.x - offset.x) * ease;
      offset.y += (target.y - offset.y) * ease;
      let moving =
        Math.abs(target.x - offset.x) > 0.1 ||
        Math.abs(target.y - offset.y) > 0.1;

      const width = el.clientWidth;
      const height = el.clientHeight;
      // The grid stays put while the page scrolls; only the pointer moves it.
      const originX = offset.x;
      const originY = offset.y;

      let hovered = null;
      if (pointer) {
        const column = Math.floor((pointer.x - originX) / CELL);
        const row = Math.floor((pointer.y - originY) / CELL);
        hovered = `${column},${row}`;
        if (!boxes.has(hovered)) boxes.set(hovered, 0);
      }

      const styles = getComputedStyle(el);
      ctx.clearRect(0, 0, width, height);

      ctx.beginPath();
      const startX = ((originX % CELL) + CELL) % CELL;
      const startY = ((originY % CELL) + CELL) % CELL;
      for (let x = startX; x < width; x += CELL) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = startY; y < height; y += CELL) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.lineWidth = 1;
      ctx.strokeStyle = styles.getPropertyValue("--grid");
      ctx.stroke();

      const accent = styles.getPropertyValue("--accent");
      for (const [key, level] of boxes) {
        const on = key === hovered;
        // Rise quickly under the pointer, fade slowly behind it.
        let next = on
          ? level + (1 - level) * (1 - Math.exp(-dt / 60))
          : level * Math.exp(-dt / 220);
        if (reduced.matches) next = on ? 1 : 0;
        if (next < 0.02) {
          boxes.delete(key);
          continue;
        }
        boxes.set(key, next);
        if (!on || next < 0.98) moving = true;

        const [column, row] = key.split(",").map(Number);
        const size = CELL * (0.6 + 0.55 * next);
        ctx.globalAlpha = HOVER_ALPHA * next;
        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.roundRect(
          originX + column * CELL + (CELL - size) / 2,
          originY + row * CELL + (CELL - size) / 2,
          size,
          size,
          3,
        );
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      // Stop looping once everything has settled.
      if (moving) request();
      else last = 0;
    };

    const request = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      el.width = el.clientWidth * ratio;
      el.height = el.clientHeight * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      request();
    };

    const move = (e) => {
      if (e.pointerType !== "mouse") return;
      if (!reduced.matches) {
        target.x = -(e.clientX / window.innerWidth - 0.5) * TRAVEL * window.innerWidth;
        target.y = -(e.clientY / window.innerHeight - 0.5) * TRAVEL * window.innerHeight;
      }
      pointer = e.target.closest?.(CONTENT)
        ? null
        : { x: e.clientX, y: e.clientY };
      request();
    };

    const leave = () => {
      pointer = null;
      request();
    };

    redraw.current = request;
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  // Repaint in the new colours when the canvas theme changes.
  useEffect(() => {
    redraw.current();
  }, [dark]);

  return <canvas ref={ref} className="gridBg" aria-hidden="true" />;
};

export default GridBackground;
