import { gsap, ScrollTrigger, SplitText, useGSAP, MOTION_OK, ENTRY_DELAY } from "./motion";

// The menu bar and tools only make an entrance on the first page load.
let introPlayed = false;

// Things already on screen wait for the transition; the rest start at once.
const delayFor = (el) =>
  el.getBoundingClientRect().top < window.innerHeight ? ENTRY_DELAY : 0;

// Triggers are measured while elements (and their frame) are still offset
// downwards, so the line sits below the screen's edge. Otherwise things that
// are already visible would stay hidden until the page is scrolled.
const ENTER = "top bottom+=100";

// Animate `el` from the given values the first time it scrolls into view.
const reveal = (el, vars, extraDelay = 0) =>
  gsap.from(el, {
    duration: 0.45,
    ease: "power3.out",
    clearProps: "all",
    ...vars,
    delay: delayFor(el) + extraDelay,
    scrollTrigger: { trigger: el, start: ENTER, once: true },
  });

const intro = () => {
  if (introPlayed) return;
  const tl = gsap.timeline({
    delay: ENTRY_DELAY,
    defaults: { ease: "back.out(1.7)", clearProps: "all" },
    onComplete: () => {
      introPlayed = true;
    },
  });
  // The signature is "written" from left to right.
  tl.from(".wordmark", { clipPath: "inset(0 100% 0 0)", duration: 1.2, ease: "power2.inOut" })
    .from(".menu > *, .profile", { y: -24, autoAlpha: 0, duration: 0.5, stagger: 0.07 }, 0.1)
    .from(".panel--file", { x: -60, autoAlpha: 0, duration: 0.6 }, 0.2)
    .from(".layers li", { x: -16, autoAlpha: 0, duration: 0.4, stagger: 0.05 }, 0.4)
    .from(".toolbar button", { scale: 0, rotation: -90, duration: 0.5, stagger: 0.07 }, 0.4);
};

const headings = (q) => {
  q("h1").forEach((el) => {
    const split = SplitText.create(el, { type: "words", mask: "words" });
    gsap.from(split.words, {
      yPercent: 110,
      rotation: 6,
      duration: 0.5,
      ease: "power4.out",
      stagger: 0.025,
      delay: ENTRY_DELAY,
      onComplete: () => split.revert(),
    });
  });
  q(".frame h2").forEach((el) => {
    const split = SplitText.create(el, { type: "words,chars" });
    gsap.from(split.chars, {
      yPercent: 80,
      autoAlpha: 0,
      duration: 0.3,
      ease: "back.out(2)",
      stagger: 0.008,
      delay: delayFor(el),
      scrollTrigger: { trigger: el, start: ENTER, once: true },
      onComplete: () => split.revert(),
    });
  });
};

const entrances = (q) => {
  q(".frame").forEach((frame) => {
    // Clear only what was animated: moving and resizing use inline styles too.
    reveal(frame, {
      y: 70,
      scale: 0.97,
      autoAlpha: 0,
      clearProps: "transform,opacity,visibility",
    });
    // Selection handles snap onto the corners, then hide again.
    gsap.fromTo(
      frame.querySelectorAll(".handle"),
      { scale: 4, opacity: 1 },
      {
        scale: 1,
        opacity: 0,
        duration: 0.5,
        ease: "expo.out",
        stagger: 0.03,
        delay: delayFor(frame) + 0.1,
        clearProps: "all",
        scrollTrigger: { trigger: frame, start: ENTER, once: true },
      },
    );
  });

  q(".frameName, .hello, .lead, .back, .actions, .frame > .button").forEach((el) =>
    reveal(el, { y: 20, autoAlpha: 0 }, 0.08),
  );
  q(".projects > li").forEach((el, i) =>
    reveal(el, { y: 90, rotation: i % 2 ? 4 : -4, autoAlpha: 0 }, (i % 2) * 0.06),
  );
  q(".companies li").forEach((el, i) =>
    reveal(el, { scale: 0, autoAlpha: 0, ease: "back.out(2)" }, (i % 4) * 0.04),
  );
  q(".roles li").forEach((el, i) =>
    reveal(el, { scale: 0, autoAlpha: 0, ease: "back.out(2.5)" }, 0.15 + i * 0.04),
  );
  q(".timeline > li").forEach((el) => reveal(el, { x: -60, autoAlpha: 0 }));
  q(".prose p, .prose li").forEach((el) => reveal(el, { y: 24, autoAlpha: 0 }));
  q(".cover, .prose img").forEach((el) =>
    reveal(el, {
      clipPath: "inset(0 100% 0 0 round 8px)",
      duration: 0.5,
      ease: "power2.out",
    }),
  );
  q(".studyNav a").forEach((el) => reveal(el, { y: 20, autoAlpha: 0 }));
};

const scrollEffects = (q) => {
  // Reading progress along the bottom of the menu bar.
  gsap.fromTo(
    q(".progress"),
    { scaleX: 0 },
    {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: true },
    },
  );

};

// Mouse-only effects. Returns a function that removes the listeners.
const pointerEffects = (q) => {
  const removers = [];
  const track = (el, onMove, onLeave) => {
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    removers.push(() => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    });
  };
  // Pointer position within the element, -0.5 to 0.5 on each axis.
  const within = (el, e) => {
    const r = el.getBoundingClientRect();
    return [(e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5];
  };

  // Buttons are pulled towards the pointer.
  q(".button, .toolbar button, .wordmark").forEach((el) => {
    const x = gsap.quickTo(el, "x", { duration: 0.4, ease: "elastic.out(1, 0.4)" });
    const y = gsap.quickTo(el, "y", { duration: 0.4, ease: "elastic.out(1, 0.4)" });
    track(
      el,
      (e) => {
        const [dx, dy] = within(el, e);
        x(dx * 12);
        y(dy * 12);
      },
      () => {
        x(0);
        y(0);
      },
    );
  });

  // Project cards tilt in 3D.
  q(".project").forEach((el) => {
    gsap.set(el, { transformPerspective: 800 });
    const rx = gsap.quickTo(el, "rotationX", { duration: 0.5, ease: "power3" });
    const ry = gsap.quickTo(el, "rotationY", { duration: 0.5, ease: "power3" });
    track(
      el,
      (e) => {
        const [dx, dy] = within(el, e);
        rx(dy * -10);
        ry(dx * 10);
      },
      () => {
        rx(0);
        ry(0);
      },
    );
  });

  return () => removers.forEach((remove) => remove());
};

// All the GSAP motion for a studio page. Skipped for reduced motion.
const useStudioMotion = (scope) => {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(scope);

      mm.add(MOTION_OK, () => {
        intro();
        headings(q);
        entrances(q);
        scrollEffects(q);

        // Lazy images change the page height, which moves the trigger points.
        const refresh = gsap.delayedCall(0.2, () => ScrollTrigger.refresh()).pause();
        const observer = new ResizeObserver(() => refresh.restart(true));
        observer.observe(q(".canvas")[0]);
        return () => observer.disconnect();
      });

      mm.add(`${MOTION_OK} and (pointer: fine)`, () => pointerEffects(q));
    },
    { scope },
  );
};

export default useStudioMotion;
