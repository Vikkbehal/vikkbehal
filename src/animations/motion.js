import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const motionOk = () => window.matchMedia(MOTION_OK).matches;

// How long entrances wait for the page transition to start clearing.
export const ENTRY_DELAY = 0.45;

export { gsap, ScrollTrigger, SplitText, useGSAP };
