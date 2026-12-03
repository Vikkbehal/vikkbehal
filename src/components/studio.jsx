import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";

import CommentLayer, { createDraft } from "./comments";
import GridBackground from "./gridBackground";
import useFrameEditing from "./useFrameEditing";
import { PROJECTS } from "../data/projects";
import { gsap, useGSAP, motionOk } from "../animations/motion";
import useSmoothScroll, { scrollToElement } from "../animations/useSmoothScroll";
import useStudioMotion from "../animations/useStudioMotion";
import "../styles/studio.css";

const RESUME_URL =
  "https://docs.google.com/document/d/108RouT2v3r69OTyEtvZDSsx38HNYhI76C4VappXoYh4/export?format=pdf";
export const EMAIL_URL = "mailto:vikkbehal@gmail.com";

const MENU = [
  { to: "/", label: "Home" },
  { to: "/work", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/blog", label: "Reads" },
];

const SOCIALS = [
  { label: "Dribbble", href: "https://dribbble.com/vikkbehal" },
  { label: "Behance", href: "https://www.behance.net/vikkbehal/moodboards" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/vikkbehal/" },
  { label: "Instagram", href: "https://www.instagram.com/ux.vikkbehal/" },
];

const TOOLS = [
  { id: "move", key: "v", label: "Move", path: "M5 3l14 8-6 1.5L10 19z" },
  {
    id: "hand",
    key: "h",
    label: "Hand (drag to scroll)",
    path: "M8 12V5.5a1.5 1.5 0 013 0V11m0-6.5a1.5 1.5 0 013 0V11m0-5a1.5 1.5 0 013 0V14c0 4-2.500 7-6 7s-5-2-7-6l-1-2.500c1-1 2.500-.5 4 1.500",
  },
  {
    id: "frame",
    key: "f",
    label: "Resize frames",
    path: "M8 3v18M16 3v18M3 8h18M3 16h18",
  },
  {
    id: "comment",
    key: "c",
    label: "Comment",
    path: "M4 5h16v11H10l-5 4v-4H4z",
  },
];

const Icon = ({ path }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d={path} />
  </svg>
);

const THEME_KEY = "portfolio-canvas";

const readDark = () => {
  try {
    return localStorage.getItem(THEME_KEY) === "dark";
  } catch {
    return false;
  }
};

export const Frame = ({ id, name, children }) => (
  <section id={id} className="frame" aria-label={name}>
    <span className="frameName" aria-hidden="true">
      {name}
    </span>
    {children}
    {["tl", "tr", "bl", "br"].map((corner) => (
      <i
        key={corner}
        className={`handle handle-${corner}`}
        data-corner={corner}
        aria-hidden="true"
      />
    ))}
  </section>
);

// Open state for a drop-down: closes on a click outside or on Escape.
const useDropdown = () => {
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const trigger = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e) => {
      if (!root.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      trigger.current.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // The panel springs open and its rows follow.
  useGSAP(
    () => {
      if (!open || !motionOk()) return;
      const panel = root.current.querySelector(".panel");
      gsap.from(panel, {
        scaleY: 0.6,
        y: -10,
        autoAlpha: 0,
        transformOrigin: "top",
        duration: 0.35,
        ease: "back.out(2)",
      });
      gsap.from(panel.querySelectorAll("li, dl > div, .button"), {
        x: -12,
        autoAlpha: 0,
        duration: 0.3,
        stagger: 0.03,
        clearProps: "all",
      });
    },
    { dependencies: [open], scope: root },
  );

  return { open, setOpen, root, trigger };
};

// "Work" in the menu bar: lists every case study.
const WorkMenu = () => {
  const { open, setOpen, root, trigger } = useDropdown();
  const { pathname } = useLocation();
  const current = pathname === "/work" || pathname.startsWith("/casestudy");
  const close = () => setOpen(false);

  return (
    <div
      className="menuGroup"
      ref={root}
      onBlur={(e) => {
        // Tabbing out of the list closes it.
        if (e.relatedTarget && !root.current.contains(e.relatedTarget)) close();
      }}
    >
      <button
        type="button"
        ref={trigger}
        className={`menuItem${current ? " active" : ""}`}
        aria-expanded={open}
        aria-controls="work-menu"
        onClick={() => setOpen((v) => !v)}
      >
        Work <span className="caret" aria-hidden="true">▾</span>
      </button>
      {open && (
        <ul id="work-menu" className="panel dropdown">
          <li>
            <NavLink to="/work" onClick={close}>
              All work
            </NavLink>
          </li>
          <li className="separator" aria-hidden="true" />
          {PROJECTS.map((p) => (
            <li key={p.title}>
              {p.to ? (
                <NavLink to={p.to} onClick={close}>
                  {p.title}
                </NavLink>
              ) : (
                <span className="disabled">
                  {p.title} <small>Upcoming</small>
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

// Header profile: photo, name and role; everything else opens in a popup.
const ProfileMenu = () => {
  const { open, setOpen, root, trigger } = useDropdown();

  return (
    <div className="profile" ref={root}>
      <button
        type="button"
        ref={trigger}
        className="profileHead"
        aria-expanded={open}
        aria-controls="profile-popup"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="avatar" aria-hidden="true">
          VB
        </span>
        <span>
          <strong>Vishal Behal</strong>
          <small>UX / Product Designer</small>
        </span>
      </button>
      {open && (
        <div id="profile-popup" className="panel profilePopup">
            <dl>
              <div>
                <dt>Location</dt>
                <dd>India</dd>
              </div>
              <div>
                <dt>Experience</dt>
                <dd>10+ years</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd className="status">Available</dd>
              </div>
            </dl>
            <a className="button" href={RESUME_URL} target="_blank" rel="noreferrer">
              Résumé
            </a>
            <p className="panelLabel">Links</p>
            <ul className="socials">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer">
                    {s.label} <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
        </div>
      )}
    </div>
  );
};

const Studio = ({ layers, children }) => {
  const [tool, setTool] = useState("move");
  const [dark, setDark] = useState(readDark);
  const drag = useRef(null);
  const canvas = useRef(null);
  const [draft, setDraft] = useState(null);
  const { pathname } = useLocation();

  // Keep the canvas colour across pages, and open each page at the top.
  useEffect(() => {
    try {
      localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
    } catch {
      /* storage unavailable */
    }
  }, [dark]);

  const studio = useRef(null);
  useSmoothScroll();
  useStudioMotion(studio);

  const editing = useFrameEditing(tool);

  const pickTool = (id) => {
    setTool(id);
    if (id !== "comment") setDraft(null);
  };

  // Keyboard shortcuts, as in a design tool: V, H, F, C.
  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      // Don't switch tools while someone is typing a comment.
      if (e.target.closest?.("input, textarea")) return;
      if (e.key === "Escape") {
        pickTool("move");
        return;
      }
      const match = TOOLS.find((t) => t.key === e.key.toLowerCase());
      if (match) pickTool(match.id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // The canvas pointer drags the page (Hand) or edits frames (Move, Resize).
  const startDrag = (e) => {
    if (tool !== "hand") {
      editing.start(e);
      return;
    }
    if (e.pointerType !== "mouse") return;
    e.preventDefault();
    drag.current = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const moveDrag = (e) => {
    editing.move(e);
    if (drag.current === null) return;
    window.scrollBy(0, drag.current - e.clientY);
    drag.current = e.clientY;
  };
  const endDrag = () => {
    editing.end();
    drag.current = null;
  };

  // In comment mode a click drops a bubble instead of following links.
  const placeComment = (e) => {
    if (tool !== "comment") return;
    if (e.target.closest(".topbar, .rail, .comment")) return;
    e.preventDefault();
    e.stopPropagation();
    const box = canvas.current.getBoundingClientRect();
    setDraft(
      createDraft(
        pathname,
        (e.clientX - box.left) / box.width,
        e.clientY - box.top,
      ),
    );
  };

  const scrollTo = (id) => scrollToElement(document.getElementById(id));

  return (
    <div
      ref={studio}
      className={`studio${dark ? " studio--dark" : ""}${
        tool === "frame" ? " studio--outlines" : ""
      }${tool === "move" ? " studio--moving" : ""}${
        tool === "comment" ? " studio--commenting" : ""
      }`}
      onClickCapture={placeComment}
    >
      <GridBackground dark={dark} />

      <header className="topbar">
        <Link to="/" className="wordmark" aria-label="Vishal Behal, home">
          VKKBHL
        </Link>
        <nav className="menu" aria-label="Main">
          {MENU.map((item) =>
            item.to === "/work" ? (
              <WorkMenu key={item.to} />
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `menuItem${isActive ? " active" : ""}`
                }
              >
                {item.label}
              </NavLink>
            ),
          )}
        </nav>
        {editing.changed && (
          <button type="button" className="resetLayout" onClick={editing.reset}>
            ↺ Reset layout
          </button>
        )}
        <ProfileMenu />
        <span className="progress" aria-hidden="true" />
      </header>

      <div className="rail">
      <div className="toolbar" role="toolbar" aria-label="Canvas tools">
        {TOOLS.map((t) => {
          const active = tool === t.id;
          return (
            <button
              key={t.id}
              type="button"
              className={active ? "active" : ""}
              aria-pressed={active}
              aria-label={t.label}
              title={`${t.label} (${t.key.toUpperCase()})`}
              onClick={() => pickTool(t.id)}
            >
              <Icon path={t.path} />
            </button>
          );
        })}
        <button
          type="button"
          aria-pressed={dark}
          aria-label="Dark canvas"
          title="Light / dark canvas"
          onClick={() => setDark((on) => !on)}
        >
          <Icon path="M12 4a8 8 0 100 16 8 8 0 000-16zm0 0v16" />
        </button>
      </div>

      <aside className="panel panel--file" aria-label="Layers" data-lenis-prevent>
        <p className="panelLabel layersLabel">Layers</p>
        <ul className="layers">
          {layers.map((layer) => (
            <li key={layer.id}>
              <button type="button" onClick={() => scrollTo(layer.id)}>
                <span aria-hidden="true">#</span> {layer.label}
              </button>
            </li>
          ))}
        </ul>
      </aside>

      </div>

      <main
        ref={canvas}
        className={`canvas${tool === "hand" ? " canvas--hand" : ""}`}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        // Stops the browser's own dragging of links and images.
        onDragStart={(e) => e.preventDefault()}
      >
        {children}
        <CommentLayer
          page={pathname}
          draft={draft}
          onDraftDone={() => setDraft(null)}
        />
      </main>
    </div>
  );
};

export default Studio;
