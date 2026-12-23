import Image from "next/image";
import type { Project } from "@/content/projects";

type Props = { project: Project; sizes: string; parallax?: boolean };

/** Screens as 16:9 artwork; projects with no public screens show one real figure instead of a made-up screenshot. */
export function ProjectArtwork({ project, sizes, parallax = false }: Props) {
  if (project.image) {
    return (
      <span className="block aspect-video overflow-hidden border border-line bg-paper">
        <span {...(parallax ? { "data-parallax": "1.5" } : {})} className={`block size-full ${parallax ? "motion-safe:scale-[1.03]" : ""}`}>
          <Image src={project.image.src} alt={project.image.alt} width={1600} height={900} sizes={sizes} className="size-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.025]" />
        </span>
      </span>
    );
  }
  const figure = project.figure;
  if (!figure) return null;
  return (
    <span className={`flex aspect-video flex-col justify-between overflow-hidden p-[6%] text-white ${figure.tone === "red" ? "bg-red" : "bg-ink"}`} style={{ containerType: "inline-size" }}>
      <span className="serif text-[7cqw] leading-none">{project.title}</span>
      <span>
        <span className="display block text-[31cqw] leading-[0.8] tabular-nums transition-transform duration-700 ease-out-expo group-hover:translate-x-[2%]">{figure.value}</span>
        <span className="mt-[4cqw] block text-[clamp(0.95rem,3.6cqw,1.6rem)] font-medium leading-tight">{figure.label}</span>
      </span>
    </span>
  );
}
