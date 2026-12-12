"use client";

// Single place to import GSAP from, so plugins are registered once.
// Every animation should run inside gsap.matchMedia() with a reduced-motion branch
// (see reference/design-system.md §8).
import { gsap } from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin, useGSAP);

export { gsap, MotionPathPlugin, ScrollTrigger, useGSAP };
