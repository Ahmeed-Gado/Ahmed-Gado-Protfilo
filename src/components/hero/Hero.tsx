"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { profile } from "@/content/profile";
import { frameUrl } from "@/lib/frames";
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
      gsap.timeline({ scrollTrigger: { trigger: section.current, start: "top top", end: () => `+=${window.innerHeight * 0.6}`, scrub: true } })
        .to("[data-hero-cue]", { autoAlpha: 0, duration: 0.3 }, 0)
        .to("[data-hero-type]", { yPercent: -18, autoAlpha: 0, stagger: 0.12, ease: "power1.in" }, 0.05);
    });
  }, { scope: section });

  return (
    <section ref={section} id="top" aria-label="Introduction" className="relative h-[440svh] max-md:h-[380svh] motion-reduce:h-svh">
      <div className="sticky top-0 h-svh overflow-hidden bg-paper">
        <picture>
          <source media="(max-aspect-ratio: 4/5)" srcSet={frameUrl("mobile", 0)} />
          <img src={frameUrl("desktop", 0)} alt={`${profile.name} at a white desk behind a red laptop, with a mug and a red notebook`} fetchPriority="high" className="absolute inset-0 size-full object-cover" />
        </picture>
        <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full opacity-0" />

        <div className="wrap relative flex h-full items-start justify-between pt-[26svh] tall:flex-col tall:justify-start tall:pt-22">
          <h1 data-hero-type className="display text-[clamp(3.6rem,10vw,12.5rem)] tall:text-[clamp(4.2rem,21vw,10rem)]">
            <span className="block overflow-hidden pb-[0.06em]"><span className="rise">{firstName}</span></span>
            <span className="serif -mt-[0.34em] block overflow-hidden pb-[0.12em] pt-[0.18em] pr-[0.1em] text-red"><span className="rise [animation-delay:90ms]">{lastName}.</span></span>
          </h1>
          <div data-hero-type className="w-[25%] pt-[1.2vw] tall:w-auto tall:pt-1">
            <p className="serif text-[clamp(1.6rem,3vw,3.4rem)] leading-[1.05]">{profile.title}</p>
            <p className="mt-3 text-muted md:text-lg tall:mt-1.5 [@media(max-height:640px)]:hidden">{profile.stack}</p>
          </div>
        </div>

        <div data-hero-cue className="wrap pointer-events-none absolute inset-x-0 bottom-6 flex items-end gap-4 motion-reduce:hidden tall:hidden">
          <span aria-hidden="true" className="cue block h-10 w-px bg-red" />
          <span className="text-sm font-medium">Scroll to enter</span>
        </div>
      </div>
    </section>
  );
}
