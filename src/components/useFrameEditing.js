import { useRef, useState } from "react";

// Temporary editing of the frames on a page: the Move tool drags them, the
// Resize tool pulls their corners. Nothing is saved, so leaving the page or
// refreshing puts everything back, as does reset().

const MIN_WIDTH = 240;
const MIN_HEIGHT = 80;
const THRESHOLD = 4; // px of movement before a press counts as a drag
const KEEP_VISIBLE = 80; // px of a frame that must stay on screen sideways

// After a drag, stop the release from also clicking a link under the pointer.
const swallowNextClick = () => {
  const swallow = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };
  window.addEventListener("click", swallow, { capture: true, once: true });
  setTimeout(() => window.removeEventListener("click", swallow, true));
};

const useFrameEditing = (tool) => {
  const [changed, setChanged] = useState(false);
  const edits = useRef(new Map()); // frame element -> { x, y }
  const action = useRef(null);
  const top = useRef(1);

  const start = (e) => {
    if (e.button !== 0) return;
    const frame = e.target.closest(".frame");
    if (!frame) return;
    const handle = e.target.closest(".handle");

    if (tool === "frame") {
      if (!handle) return;
    } else if (tool === "move") {
      // Touch keeps scrolling the page, and controls keep working.
      if (e.pointerType === "touch") return;
      if (e.target.closest("button, input, textarea, select, .comment")) return;
    } else {
      return;
    }
    e.preventDefault(); // no text selection while dragging

    const rect = frame.getBoundingClientRect();
    const position = edits.current.get(frame) ?? { x: 0, y: 0 };
    action.current = {
      frame,
      // "tl", "tr", "bl" or "br" when resizing
      corner: tool === "frame" ? handle.dataset.corner : null,
      startX: e.clientX,
      startY: e.clientY + window.scrollY,
      from: { ...position },
      rect,
      moved: false,
    };
  };

  const move = (e) => {
    const a = action.current;
    if (!a) return;
    // The button was released somewhere we didn't hear about.
    if (e.buttons === 0) {
      end();
      return;
    }
    let dx = e.clientX - a.startX;
    let dy = e.clientY + window.scrollY - a.startY;
    if (!a.moved) {
      if (Math.hypot(dx, dy) < THRESHOLD) return;
      a.moved = true;
      // Capture only once dragging, so plain clicks still reach their target.
      e.currentTarget.setPointerCapture(e.pointerId);
      a.frame.classList.add("frame--active");
      top.current = Math.min(top.current + 1, 9);
      a.frame.style.zIndex = top.current;
      setChanged(true);
    }

    let { x, y } = a.from;
    if (a.corner === null) {
      const screen = document.documentElement.clientWidth;
      dx = Math.min(
        Math.max(dx, KEEP_VISIBLE - a.rect.right),
        screen - KEEP_VISIBLE - a.rect.left,
      );
      x += dx;
      y += dy;
    } else {
      const left = a.corner.endsWith("l");
      const upper = a.corner.startsWith("t");
      const width = Math.max(MIN_WIDTH, a.rect.width + (left ? -dx : dx));
      const height = Math.max(MIN_HEIGHT, a.rect.height + (upper ? -dy : dy));
      a.frame.style.width = `${width}px`;
      a.frame.style.minHeight = `${height}px`;
      // Content can hold a frame taller than asked, so measure what we got.
      const actual = a.frame.getBoundingClientRect();
      if (left) x += a.rect.width - actual.width;
      if (upper) y += a.rect.height - actual.height;
    }
    a.frame.style.translate = `${x}px ${y}px`;
    edits.current.set(a.frame, { x, y });
  };

  const end = () => {
    const a = action.current;
    if (!a) return;
    action.current = null;
    a.frame.classList.remove("frame--active");
    if (a.moved) swallowNextClick();
  };

  const reset = () => {
    // Includes frames that were only raised or resized.
    document.querySelectorAll(".studio .frame").forEach((frame) => {
      frame.style.translate = "";
      frame.style.width = "";
      frame.style.minHeight = "";
      frame.style.zIndex = "";
    });
    edits.current.clear();
    top.current = 1;
    setChanged(false);
  };

  return { changed, reset, start, move, end };
};

export default useFrameEditing;
