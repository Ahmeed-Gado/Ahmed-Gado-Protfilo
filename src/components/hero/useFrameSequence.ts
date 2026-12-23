"use client";

import { useEffect, type RefObject } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import { frameUrl, loadOrder, nearestLoaded, SEQUENCES } from "@/lib/frames";

gsap.registerPlugin(ScrollTrigger);

const PARALLEL_LOADS = 6;

/** object-fit: cover, for canvas. */
function drawCover(context: CanvasRenderingContext2D, image: HTMLImageElement) {
  const { width, height } = context.canvas;
  const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
  const w = image.naturalWidth * scale;
  const h = image.naturalHeight * scale;
  context.drawImage(image, (width - w) / 2, (height - h) / 2, w, h);
}

function runSequence(canvas: HTMLCanvasElement, section: HTMLElement, name: keyof typeof SEQUENCES) {
  const { count } = SEQUENCES[name];
  const context = canvas.getContext("2d", { alpha: false });
  if (!context) return () => {};

  const frames: (HTMLImageElement | undefined)[] = new Array(count);
  const queue = loadOrder(count);
  let wanted = 0;
  let drawn = -1;
  let stopped = false;

  const draw = (force = false) => {
    const index = nearestLoaded(frames, wanted);
    if (index === -1 || (index === drawn && !force)) return;
    drawn = index;
    drawCover(context, frames[index]!);
    canvas.style.opacity = "1";
  };
  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio, 2);
    const cap = Math.min(1, SEQUENCES[name].width / (canvas.clientWidth * ratio));
    canvas.width = Math.round(canvas.clientWidth * ratio * cap);
    canvas.height = Math.round(canvas.clientHeight * ratio * cap);
    draw(true);
  };
  const loadNext = () => {
    const index = queue.shift();
    if (index === undefined || stopped) return;
    const image = new Image();
    image.src = frameUrl(name, index);
    image.decode().then(() => {
      if (stopped) return;
      frames[index] = image;
      draw();
    }).catch(() => { /* a missing frame is covered by its nearest neighbour */ }).finally(loadNext);
  };

  const trigger = ScrollTrigger.create({
    trigger: section,
    start: "top top",
    // The last viewport is left for the introduction to slide up over the white screen.
    end: () => `+=${section.offsetHeight - window.innerHeight * 1.75}`,
    onUpdate: ({ progress }) => { wanted = Math.round(progress * (count - 1)); draw(); },
    onRefresh: ({ progress }) => { wanted = Math.round(progress * (count - 1)); draw(); },
  });
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  for (let i = 0; i < PARALLEL_LOADS; i++) loadNext();

  return () => {
    stopped = true;
    observer.disconnect();
    trigger.kill();
  };
}

export function useFrameSequence(canvasRef: RefObject<HTMLCanvasElement | null>, sectionRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;
    const media = gsap.matchMedia();
    media.add({ mobile: "(max-aspect-ratio: 4/5) and (prefers-reduced-motion: no-preference)", desktop: "(min-aspect-ratio: 4/5) and (prefers-reduced-motion: no-preference)" }, ({ conditions }) =>
      runSequence(canvas, section, conditions?.mobile ? "mobile" : "desktop"));
    return () => media.revert();
  }, [canvasRef, sectionRef]);
}
