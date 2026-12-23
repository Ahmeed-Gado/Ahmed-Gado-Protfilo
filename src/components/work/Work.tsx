import { featuredProjects, moreProjects, type Project } from "@/content/projects";
import { MoreProjects } from "./MoreProjects";
import { ProjectArtwork } from "./ProjectArtwork";
import { ProjectDialog } from "./ProjectDialog";
import { ProjectLinkButton } from "./ProjectLinkButton";

/** Editorial placement per slot: one wide opener, then offset pairs. */
const slots = [
  { className: "md:col-span-12", sizes: "(min-width: 1536px) 1400px, 94vw" },
  { className: "md:col-span-5", sizes: "(min-width: 768px) 40vw, 94vw" },
  { className: "md:col-span-7 md:mt-40", sizes: "(min-width: 768px) 55vw, 94vw" },
  { className: "md:col-span-7", sizes: "(min-width: 768px) 55vw, 94vw" },
  { className: "md:col-span-5 md:mt-40", sizes: "(min-width: 768px) 40vw, 94vw" },
  { className: "md:col-span-5", sizes: "(min-width: 768px) 40vw, 94vw" },
  { className: "md:col-span-7 md:mt-40", sizes: "(min-width: 768px) 55vw, 94vw" },
];

function FeaturedProject({ project, index }: { project: Project; index: number }) {
  const slot = slots[index % slots.length];
  return (
    <article className={slot.className}>
      <ProjectLinkButton slug={project.slug} className="group block w-full text-left">
        <ProjectArtwork project={project} sizes={slot.sizes} parallax />
        <span className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <span role="heading" aria-level={3} className="display display-sm transition-colors group-hover:text-red">{project.title}</span>
          <span className="serif text-xl text-muted md:text-2xl">{project.kind}</span>
        </span>
        <span className="mt-2 block max-w-[52ch] text-lg leading-relaxed text-muted">{project.summary}</span>
        <span className="underline-draw mt-3 inline-block font-medium text-red">View project</span>
      </ProjectLinkButton>
    </article>
  );
}

export function Work() {
  return (
    <section id="work" className="wrap py-24 md:py-36">
      <div className="mb-14 md:mb-20">
        <h2 data-lines className="display display-xl">Selected <span className="serif">work</span></h2>
      </div>
      <div className="grid gap-x-10 gap-y-20 md:grid-cols-12 md:gap-y-32">
        {featuredProjects.map((project, index) => <FeaturedProject key={project.slug} project={project} index={index} />)}
      </div>
      <MoreProjects projects={moreProjects} />
      <ProjectDialog />
    </section>
  );
}
