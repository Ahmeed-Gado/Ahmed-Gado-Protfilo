"use client";

import type { ComponentProps } from "react";
import { openProject } from "./useProjectHash";

/** A real link to the project's own URL, opened as an overlay in place. */
export function ProjectLinkButton({ slug, ...props }: { slug: string } & Omit<ComponentProps<"a">, "href" | "onClick">) {
  return (
    <a {...props} href={`#work/${slug}`} onClick={(event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      openProject(slug);
    }} />
  );
}
