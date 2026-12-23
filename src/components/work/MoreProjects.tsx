"use client";

import gsap from "gsap";
import Image from "next/image";
import { useRef, useState } from "react";
import type { Project } from "@/content/projects";
import { ProjectLinkButton } from "./ProjectLinkButton";

/** Typographic index. On a mouse the artwork follows the pointer; on touch each row carries its own thumbnail. */
export function MoreProjects({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(projects[0]?.slug);
  const preview = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);

  const follow = (event: React.PointerEvent) => {
    const box = list.current?.getBoundingClientRect();
    if (event.pointerType !== "mouse" || !box) return;
    gsap.to(preview.current, { y: event.clientY - box.top - 120, duration: 0.6, ease: "power3.out", overwrite: true });
  };

  return (
    <div className="mt-28 md:mt-44">
      <h3 className="display display-sm">More projects</h3>
      <div ref={list} onPointerMove={follow} className="relative mt-8">
        <ul className="border-t border-line">
          {projects.map((project) => (
            <li key={project.slug} className="border-b border-line">
              <ProjectLinkButton slug={project.slug} onPointerEnter={() => setActive(project.slug)} onFocus={() => setActive(project.slug)}
                className="group flex items-center gap-5 py-5 md:grid md:grid-cols-12 md:py-7">
                {project.image && <Image src={project.image.src} alt="" width={320} height={180} sizes="112px" className="aspect-video w-28 shrink-0 border border-line object-cover md:hidden" />}
                <span className="md:contents">
                  <span className="display display-sm block text-2xl transition-[color,transform] duration-300 ease-out-expo group-hover:translate-x-2 group-hover:text-red md:col-span-5 md:text-[clamp(1.75rem,3.1vw,3rem)]">{project.title}</span>
                  <span className="mt-1 block text-muted md:col-span-3 md:mt-0 md:text-lg">{project.kind}</span>
                </span>
              </ProjectLinkButton>
            </li>
          ))}
        </ul>
        <div ref={preview} aria-hidden="true" className="pointer-events-none absolute right-0 top-0 z-10 hidden w-[30%] md:block">
          {projects.map((project) => project.image && (
            <Image key={project.slug} src={project.image.src} alt="" width={800} height={450} sizes="30vw"
              className={`absolute inset-x-0 top-0 aspect-video w-full border border-line object-cover transition-[opacity,clip-path] duration-500 ease-out-expo ${active === project.slug ? "opacity-100 [clip-path:inset(0)]" : "opacity-0 [clip-path:inset(12%_0)]"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
