"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { useEffect } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export const SCROLL_LOCK_EVENT = "portfolio:scroll-lock";

/** Freezes smooth scrolling while an overlay is open. */
export const setScrollLock = (locked: boolean) => window.dispatchEvent(new CustomEvent(SCROLL_LOCK_EVENT, { detail: locked }));

function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ anchors: { offset: 0 }, lerp: 0.12 });
    const tick = (time: number) => lenis.raf(time * 1000);
    const onLock = (event: Event) => ((event as CustomEvent<boolean>).detail ? lenis.stop() : lenis.start());
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    window.addEventListener(SCROLL_LOCK_EVENT, onLock);
    return () => {
      window.removeEventListener(SCROLL_LOCK_EVENT, onLock);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
}

/**
 * Drives every scroll effect from data attributes so sections can stay server components:
 * data-lines (masked line reveal), data-stagger (children rise in turn),
 * data-parallax="n" (image drifts n% each way inside its frame), data-draw (line grows with scroll).
 */
export function MotionRoot() {
  useSmoothScroll();

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector);
      const splits = all("[data-lines]").map((element) =>
        SplitText.create(element, {
          type: "lines",
          mask: "lines",
          linesClass: "pb-[0.14em] -mb-[0.14em]",
          aria: "none",
          autoSplit: true,
          onSplit: (self) => gsap.from(self.lines, { yPercent: 110, duration: 1.1, ease: "expo.out", stagger: 0.09, scrollTrigger: { trigger: element, start: "top 86%", once: true } }),
        }),
      );
      all("[data-stagger]").forEach((element) => {
        gsap.from(element.children, { y: 36, autoAlpha: 0, duration: 0.9, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: element, start: "top 85%", once: true } });
      });
      all("[data-parallax]").forEach((element) => {
        const drift = Number(element.dataset.parallax) || 4;
        gsap.fromTo(element, { yPercent: -drift }, { yPercent: drift, ease: "none", scrollTrigger: { trigger: element.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
      });
      all("[data-draw]").forEach((element) => {
        gsap.from(element, { scaleY: 0, transformOrigin: "top", ease: "none", scrollTrigger: { trigger: element, start: "top 70%", end: "bottom 60%", scrub: 0.4 } });
      });
      return () => splits.forEach((split) => split.revert());
    });
  });

  return null;
}
