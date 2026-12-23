"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { setScrollLock } from "@/components/motion/MotionRoot";
import { profile } from "@/content/profile";

const links = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

/** True while the pinned introduction is on screen. */
function useInsideHero() {
  const [inside, setInside] = useState(true);
  useEffect(() => {
    const intro = document.getElementById("intro");
    if (!intro) return;
    const observer = new IntersectionObserver(([entry]) => setInside(entry.boundingClientRect.top > window.innerHeight * 0.5), { rootMargin: "0px 0px -50% 0px" });
    observer.observe(intro);
    return () => observer.disconnect();
  }, []);
  return inside;
}

export function SiteHeader() {
  const insideHero = useInsideHero();
  const menu = useRef<HTMLDialogElement>(null);

  const openMenu = () => { menu.current?.showModal(); setScrollLock(true); };
  const closeMenu = () => menu.current?.close();

  return (
    <header className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${insideHero ? "border-transparent" : "border-line bg-paper"}`}>
      <div className="wrap flex h-18 items-center justify-between gap-6">
        <a href="#top" aria-label={`ag. ${profile.name}, back to top`} className="serif py-2 text-3xl leading-none">
          ag<span className="text-red">.</span>
        </a>
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {links.map((link) => <a key={link.href} href={link.href} className="underline-draw py-2 font-medium">{link.label}</a>)}
        </nav>
        <div className="flex items-center gap-3">
          <a href="#intro" tabIndex={insideHero ? 0 : -1} aria-hidden={!insideHero} className={`underline-draw hidden py-2 font-medium text-red transition-opacity sm:block ${insideHero ? "" : "pointer-events-none opacity-0"}`}>
            Skip intro
          </a>
          <button type="button" onClick={openMenu} aria-label="Open menu" className="-mr-3 grid size-12 place-items-center md:hidden"><Menu size={26} /></button>
        </div>
      </div>

      <dialog ref={menu} aria-label="Menu" onClose={() => setScrollLock(false)} className="sheet h-dvh w-screen bg-paper text-ink md:hidden">
        <div className="wrap flex h-full flex-col pb-8">
          <div className="flex h-18 shrink-0 items-center justify-between">
            <span className="serif text-3xl leading-none">ag<span className="text-red">.</span></span>
            <button type="button" onClick={closeMenu} aria-label="Close menu" className="-mr-3 grid size-12 place-items-center"><X size={26} /></button>
          </div>
          <nav aria-label="Mobile" className="mt-6 flex flex-col">
            {links.map((link) => <a key={link.href} href={link.href} onClick={closeMenu} className="display border-b border-line py-4 text-5xl active:text-red">{link.label}</a>)}
          </nav>
          <a href={profile.resume.href} download={profile.resume.filename} className="btn mt-auto w-full">Download resume</a>
        </div>
      </dialog>
    </header>
  );
}
