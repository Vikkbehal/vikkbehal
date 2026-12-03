import React, { useRef, useState, useSyncExternalStore } from "react";

// Temporary comments: held in memory only, so they survive moving between
// pages but disappear when the site is refreshed. Nothing is sent anywhere.

// All dark enough for white text.
const COLORS = ["#d6336c", "#7048e8", "#2b6f6a", "#087f5b", "#b34700", "#c92a2a"];

let comments = [];
let nextId = 1;
const listeners = new Set();

const update = (next) => {
  comments = next;
  listeners.forEach((notify) => notify());
};

const subscribe = (notify) => {
  listeners.add(notify);
  return () => listeners.delete(notify);
};

const randomColor = () => COLORS[Math.floor(Math.random() * COLORS.length)];

export const createDraft = (page, x, y) => ({
  page,
  x, // fraction of the canvas width
  y, // pixels from the top of the canvas
  // Which way the box opens. Fixed here so it doesn't flip while being dragged.
  flip: x > 0.6,
  color: randomColor(),
});

const addComment = (draft, text) =>
  update([...comments, { ...draft, id: nextId++, text, liked: false }]);

const toggleLike = (id) =>
  update(comments.map((c) => (c.id === id ? { ...c, liked: !c.liked } : c)));

// Bubbles near the right edge open leftwards so they stay on screen.
const place = ({ x, y, color }) => ({
  left: `${x * 100}%`,
  top: y,
  "--bubble": color,
});
const side = ({ flip }) => (flip ? " comment--left" : "");

const moveComment = (id, position) =>
  update(comments.map((c) => (c.id === id ? { ...c, ...position } : c)));

// Pointer handlers that drag a comment, reporting its new position to onMove.
const useDrag = (position, onMove) => {
  const drag = useRef(null);

  const onPointerDown = (e) => {
    if (e.button !== 0 || e.target.closest("button")) return;
    e.preventDefault(); // no text selection; a typing cursor stays put
    e.stopPropagation();
    const box = e.currentTarget.closest(".comment");
    const rect = box.getBoundingClientRect();
    drag.current = {
      pointer: { x: e.clientX, y: e.clientY + window.scrollY },
      from: position,
      canvasWidth: box.offsetParent.clientWidth,
      // How far it can travel and stay on screen, below the menu bar.
      minX: 8 - rect.left,
      maxX: document.documentElement.clientWidth - 8 - rect.right,
      minY: 52 - (rect.top + window.scrollY),
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d) return;
    const dx = Math.min(Math.max(e.clientX - d.pointer.x, d.minX), d.maxX);
    const dy = Math.max(e.clientY + window.scrollY - d.pointer.y, d.minY);
    onMove({ x: d.from.x + dx / d.canvasWidth, y: d.from.y + dy });
  };

  const stop = () => {
    drag.current = null;
  };

  return { onPointerDown, onPointerMove, onPointerUp: stop, onPointerCancel: stop };
};

const Bubble = ({ comment }) => {
  const dragHandlers = useDrag({ x: comment.x, y: comment.y }, (position) =>
    moveComment(comment.id, position),
  );

  return (
    <div
      className={`comment comment--posted${side(comment)}`}
      style={place(comment)}
      title="Drag to move"
      {...dragHandlers}
    >
      <p>{comment.text}</p>
      <button
        type="button"
        className="commentLike"
        aria-pressed={comment.liked}
        aria-label="Like this comment"
        onClick={() => toggleLike(comment.id)}
      >
        {comment.liked ? "♥ 1" : "♡ Like"}
      </button>
    </div>
  );
};

const Draft = ({ draft, onDone }) => {
  const [text, setText] = useState("");
  const [position, setPosition] = useState({ x: draft.x, y: draft.y });
  const dragHandlers = useDrag(position, setPosition);

  const submit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    addComment({ ...draft, ...position }, text.trim());
    onDone();
  };

  return (
    <form
      className={`comment comment--draft${side(draft)}`}
      style={place({ ...draft, ...position })}
      onSubmit={submit}
    >
      <p
        className="commentTitle"
        title="Drag to move"
        {...dragHandlers}
      >
        Comment
        <span aria-hidden="true">⠿</span>
      </p>
      <textarea
        data-lenis-prevent
        autoFocus
        rows={3}
        maxLength={200}
        value={text}
        aria-label="Your comment"
        placeholder="Add a comment…"
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) submit(e);
          if (e.key === "Escape") {
            e.stopPropagation();
            onDone();
          }
        }}
      />
      <div className="commentActions">
        <button type="button" onClick={onDone}>
          Cancel
        </button>
        <button type="submit" disabled={!text.trim()}>
          Post
        </button>
      </div>
    </form>
  );
};

const CommentLayer = ({ page, draft, onDraftDone }) => {
  const all = useSyncExternalStore(subscribe, () => comments);

  return (
    <>
      {all
        .filter((c) => c.page === page)
        .map((c) => (
          <Bubble key={c.id} comment={c} />
        ))}
      {draft && (
        <Draft
          key={`${draft.x}-${draft.y}`}
          draft={draft}
          onDone={onDraftDone}
        />
      )}
    </>
  );
};

export default CommentLayer;
