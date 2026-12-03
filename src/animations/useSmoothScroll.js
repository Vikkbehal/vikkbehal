import { useEffect } from "react";
import LocomotiveScroll from "locomotive-scroll";
import "locomotive-scroll/dist/locomotive-scroll.css";

import { ScrollTrigger, motionOk } from "./motion";

let scroller = null;

export const scrollToElement = (el) => {
  if (!el) return;
  if (scroller) scroller.scrollTo(el, { offset: -84 });
  else el.scrollIntoView();
};

// Locomotive Scroll: smooth wheel scrolling, plus parallax on any element
// carrying data-scroll data-scroll-speed. Off when reduced motion is set.
const useSmoothScroll = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    if (!motionOk()) return;
    const instance = new LocomotiveScroll({
      lenisOptions: { lerp: 0.25 },
      scrollCallback: () => ScrollTrigger.update(),
    });
    scroller = instance;
    return () => {
      instance.destroy();
      scroller = null;
    };
  }, []);
};

export default useSmoothScroll;
