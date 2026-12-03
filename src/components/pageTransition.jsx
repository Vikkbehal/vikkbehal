import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router";

import { gsap, motionOk } from "../animations/motion";
import "../styles/transition.css";

// Several transition styles to try out. Once one is chosen, keep it and delete
// the others along with the picker at the bottom of this file.
//
// cover() hides the old page, reveal() shows the new one. reveal() must set its
// own starting state, because back and forward arrive without a cover().

const canvas = () => document.querySelector(".studio .canvas");

// Scale around the middle of what is on screen, not of the whole tall page.
const centre = (el) => `50% ${window.innerHeight / 2 - el.getBoundingClientRect().top}px`;

const STYLES = {
  fade: {
    label: "Fade",
    cover: (tl) => {
      const el = canvas();
      if (!el) return;
      tl.to(el, {
        autoAlpha: 0,
        scale: 0.97,
        transformOrigin: centre(el),
        duration: 0.3,
        ease: "power2.in",
      });
    },
    reveal: (tl) => {
      const el = canvas();
      if (!el) return;
      tl.fromTo(
        el,
        { autoAlpha: 0, scale: 1.02, transformOrigin: centre(el) },
        { autoAlpha: 1, scale: 1, duration: 0.6, ease: "power2.out", clearProps: "all" },
      );
    },
  },
  curtain: {
    label: "Curtain",
    parts: 1,
    cover: (tl, parts) =>
      tl.fromTo(
        parts,
        { yPercent: 100, borderRadius: "50% 50% 0 0 / 20% 20% 0 0" },
        { yPercent: 0, borderRadius: "0% 0% 0 0 / 0% 0% 0 0", duration: 0.55, ease: "power3.inOut" },
      ),
    reveal: (tl, parts) =>
      tl.fromTo(
        parts,
        { yPercent: 0, borderRadius: "0 0 0% 0% / 0 0 0% 0%" },
        { yPercent: -100, borderRadius: "0 0 50% 50% / 0 0 20% 20%", duration: 0.6, ease: "power3.inOut" },
      ),
  },
  blinds: {
    label: "Blinds",
    parts: 6,
    cover: (tl, parts) =>
      tl.fromTo(
        parts,
        { scaleY: 0, transformOrigin: "bottom" },
        { scaleY: 1, duration: 0.4, ease: "power3.inOut", stagger: 0.05 },
      ),
    reveal: (tl, parts) =>
      tl.fromTo(
        parts,
        { scaleY: 1, transformOrigin: "top" },
        { scaleY: 0, duration: 0.4, ease: "power3.inOut", stagger: 0.05 },
      ),
  },
  circle: {
    label: "Circle",
    parts: 1,
    // Grows from where you clicked, then closes into the middle.
    cover: (tl, parts, { x, y }) =>
      tl.fromTo(
        parts,
        { clipPath: `circle(0% at ${x}px ${y}px)` },
        { clipPath: `circle(150% at ${x}px ${y}px)`, duration: 0.6, ease: "power2.inOut" },
      ),
    reveal: (tl, parts) =>
      tl.fromTo(
        parts,
        { clipPath: "circle(75% at 50% 50%)" },
        { clipPath: "circle(0% at 50% 50%)", duration: 0.55, ease: "power2.inOut" },
      ),
  },
};

const STORAGE_KEY = "portfolio-transition";

const readStyle = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved in STYLES ? saved : "fade";
  } catch {
    return "fade";
  }
};

const PageTransition = () => {
  const [name, setName] = useState(readStyle);
  const current = useRef(name);
  const root = useRef(null);
  const running = useRef(null);
  const busy = useRef(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // Build one half of a transition in the chosen style.
  const play = (half, point, onComplete) => {
    const style = STYLES[current.current];
    const overlay = root.current;
    overlay.className = `transition transition--${current.current}`;
    overlay.replaceChildren(
      ...(half === "reveal" || !overlay.children.length
        ? Array.from({ length: style.parts ?? 0 }, () => document.createElement("i"))
        : overlay.children),
    );

    running.current?.kill();
    const tl = gsap.timeline({ onComplete });
    tl.set(overlay, { autoAlpha: 1, pointerEvents: "auto" });
    style[half](tl, Array.from(overlay.children), point);
    if (half === "reveal") {
      tl.set(overlay, { autoAlpha: 0, pointerEvents: "none" });
    }
    running.current = tl;
  };

  const arrive = () =>
    play("reveal", null, () => {
      busy.current = false;
    });

  // Arriving (first load, links, back and forward).
  useLayoutEffect(() => {
    if (!motionOk()) return;
    busy.current = false;
    arrive();
    return () => running.current?.kill();
  }, [pathname]);

  // Leaving: hold the link, cover the page, then change route.
  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest?.("a[href]");
      if (!link || link.target === "_blank" || link.hasAttribute("download")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;
      // In comment mode a click on the canvas places a comment instead.
      if (link.closest(".studio--commenting .canvas")) return;
      if (!motionOk()) return;

      e.preventDefault();
      if (busy.current) return;
      busy.current = true;
      root.current.replaceChildren();
      // Keyboard clicks have no position, so use the middle of the link.
      const box = link.getBoundingClientRect();
      const point = e.detail
        ? { x: e.clientX, y: e.clientY }
        : { x: box.x + box.width / 2, y: box.y + box.height / 2 };
      play("cover", point, () => navigate(url.pathname + url.search + url.hash));
    };
    // Capture phase, so this runs before the router's own link handling.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [navigate]);

  // Choosing a style plays it straight away on the current page.
  const choose = (next, e) => {
    if (busy.current) return;
    busy.current = true;
    current.current = next;
    setName(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage unavailable */
    }
    root.current.replaceChildren();
    play("cover", { x: e.clientX, y: e.clientY }, arrive);
  };

  return (
    <>
      <div ref={root} className="transition" aria-hidden="true" />
      {motionOk() && (
        <div className="transitionPicker" role="group" aria-label="Page transition preview">
          <span>Transition</span>
          {Object.entries(STYLES).map(([key, style]) => (
            <button
              key={key}
              type="button"
              aria-pressed={name === key}
              onClick={(e) => choose(key, e)}
            >
              {style.label}
            </button>
          ))}
        </div>
      )}
    </>
  );
};

export default PageTransition;
