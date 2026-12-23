"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { profile } from "@/content/profile";
import { useFrameSequence } from "./useFrameSequence";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const [firstName, lastName] = profile.name.split(" ");

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  useFrameSequence(canvas, section);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ scrollTrigger: { trigger: section.current, start: "top top", end: () => `+=${window.innerHeight * 0.85}`, scrub: true } })
        .to("[data-hero-cue]", { autoAlpha: 0, duration: 0.3 }, 0)
        .to("[data-hero-type]", { yPercent: -18, autoAlpha: 0, stagger: 0.12, ease: "power1.in" }, 0.05);
    });
  }, { scope: section });

  return (
    <section ref={section} id="top" aria-label="Introduction" className="relative h-[440svh] max-md:h-[380svh] motion-reduce:h-svh">
      <div className="sticky top-0 h-svh overflow-hidden bg-paper">
        <picture>
          <source media="(max-aspect-ratio: 4/5)" srcSet="/hero/mobile/000.webp" />
          <img src="/hero/desktop/000.webp" alt="A silver laptop on a white desk beside a mug and a red notebook" fetchPriority="high" className="absolute inset-0 size-full object-cover" />
        </picture>
        <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full opacity-0" />

        <div className="wrap relative flex h-full flex-col pb-8 pt-28 md:justify-center md:pb-24 md:pt-24">
          <h1 data-hero-type className="display text-[clamp(4.4rem,23vw,8rem)] md:text-[clamp(5rem,11.4vw,13rem)]">
            <span className="block overflow-hidden pb-[0.06em]"><span className="rise">{firstName}</span></span>
            <span className="-mt-[0.1em] block overflow-hidden pb-[0.06em]"><span className="rise [animation-delay:90ms]">{lastName}<span className="text-red">.</span></span></span>
          </h1>
          <div data-hero-type className="mt-4 md:mt-6">
            <p className="serif text-[clamp(1.7rem,2.7vw,2.9rem)] leading-tight">{profile.title}</p>
            <p className="mt-2 text-muted md:text-lg">{profile.stack}</p>
          </div>
        </div>

        <div data-hero-cue className="pointer-events-none absolute inset-x-0 bottom-6 flex flex-col items-center gap-3 motion-reduce:hidden">
          <span className="text-sm font-medium">Scroll to enter</span>
          <span aria-hidden="true" className="cue block h-10 w-px bg-red" />
        </div>
      </div>
    </section>
  );
}
