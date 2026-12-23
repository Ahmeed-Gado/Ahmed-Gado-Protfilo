"use client";

import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { setScrollLock } from "@/components/motion/MotionRoot";
import { allProjects, type Project } from "@/content/projects";
import { ProjectArtwork } from "./ProjectArtwork";
import { closeProject, openProject, useOpenProject } from "./useProjectHash";

function ProjectDetail({ project }: { project: Project }) {
  const next = allProjects[(allProjects.indexOf(project) + 1) % allProjects.length];
  return (
    <div className="wrap pb-16 pt-4">
      <p className="serif text-2xl text-red">{project.kind}</p>
      <h2 id="project-title" tabIndex={-1} className="display display-lg mt-2 outline-none">{project.title}</h2>
      <div className="mt-8"><ProjectArtwork project={project} sizes="(min-width: 1536px) 1400px, 94vw" /></div>
      {project.artworkNote && <p className="mt-3 text-muted">{project.artworkNote}</p>}
      <div className="mt-10 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="display-sm font-medium leading-tight">{project.summary}</p>
          <ul className="mt-8 max-w-[62ch] space-y-4 text-lg leading-relaxed text-muted">
            {project.details.map((detail) => <li key={detail} className="border-l-2 border-red pl-5">{detail}</li>)}
          </ul>
        </div>
        <div className="space-y-8 md:col-span-4 md:col-start-9">
          <div>
            <h3 className="font-semibold">Built with</h3>
            <p className="mt-2 text-lg leading-relaxed text-muted">{project.stack.join(", ")}</p>
          </div>
          {project.links.length > 0 && (
            <ul className="flex flex-col items-start gap-3">
              {project.links.map((link) => (
                <li key={link.href}><a href={link.href} target="_blank" rel="noopener noreferrer" className="btn">{link.label} <ArrowUpRight size={18} aria-hidden="true" /></a></li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <button type="button" onClick={() => openProject(next.slug)} className="group mt-16 block w-full border-t border-line pt-6 text-left">
        <span className="text-muted">Next project</span>
        <span className="display display-sm mt-1 block transition-colors group-hover:text-red">{next.title}</span>
      </button>
    </div>
  );
}

export function ProjectDialog() {
  const project = useOpenProject();
  const dialog = useRef<HTMLDialogElement>(null);
  const isOpen = project !== undefined;

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const opener = document.activeElement;
    if (isOpen && !element.open) element.showModal();
    if (!isOpen && element.open) element.close();
    if (!isOpen) return;
    // Going back to an address like #intro would make the browser jump there, so position and focus are put back by hand.
    const top = window.scrollY;
    setScrollLock(true);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
      const restore = () => window.scrollTo({ top, behavior: "instant" });
      restore();
      requestAnimationFrame(() => { 
        restore();
        if (opener instanceof HTMLElement && opener !== document.body) opener.focus({ preventScroll: true });
        setScrollLock(false);
      });
    };
  }, [isOpen]);

  useEffect(() => {
    if (!project) return;
    dialog.current?.scrollTo(0, 0);
    document.getElementById("project-title")?.focus({ preventScroll: true });
  }, [project]);

  return (
    <dialog ref={dialog} aria-labelledby="project-title" data-lenis-prevent
      onCancel={(event) => { event.preventDefault(); closeProject(); }}
      onClose={closeProject}
      onClick={(event) => { if (event.target === event.currentTarget) closeProject(); }}
      className="sheet mt-auto h-[calc(100dvh-1.5rem)] w-screen overflow-y-auto overscroll-contain bg-paper text-ink">
      {project && (
        <div>
          <div className="sticky top-0 z-10 bg-paper">
            <div className="wrap flex h-16 items-center justify-end">
              <button type="button" onClick={closeProject} className="-mr-3 inline-flex min-h-12 items-center gap-2 px-3 font-medium hover:text-red">Close <X size={22} aria-hidden="true" /></button>
            </div>
          </div>
          <ProjectDetail key={project.slug} project={project} />
        </div>
      )}
    </dialog>
  );
}
