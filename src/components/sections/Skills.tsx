"use client";

import { useState } from "react";
import { SkillIcon } from "@/components/ui/SkillIcon";
import { skillGroups, type SkillGroupId } from "@/content/skills";

export function Skills() {
  const [active, setActive] = useState<SkillGroupId | null>(null);

  return (
    <section id="skills" className="border-y border-line py-24 md:py-36">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
          <h2 data-lines className="display display-lg">Skills and <span className="serif">tools</span></h2>
          <div role="group" aria-label="Highlight skills by category" className="flex flex-wrap gap-x-6 gap-y-1">
            {skillGroups.map((group) => (
              <button key={group.id} type="button" aria-pressed={active === group.id} onClick={() => setActive(active === group.id ? null : group.id)}
                className={`min-h-11 border-b-2 font-medium transition-colors ${active === group.id ? "border-red text-red" : "border-transparent hover:border-ink"}`}>
                {group.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 space-y-10 md:mt-20 md:space-y-0">
          {skillGroups.map((group) => {
            const dimmed = active !== null && active !== group.id;
            return (
              <div key={group.id} className={`grid gap-3 transition-opacity duration-500 md:grid-cols-12 md:items-baseline md:border-t md:border-line md:py-7 ${dimmed ? "opacity-20" : ""}`}>
                <h3 className="serif text-2xl text-red md:col-span-3">{group.label}</h3>
                <ul className="flex flex-wrap gap-x-7 gap-y-2 md:col-span-9 md:gap-x-10">
                  {group.skills.map((skill) => (
                    <li key={skill} className="display display-sm flex items-center gap-[0.35em] transition-transform duration-300 hover:-translate-y-0.5">
                      <SkillIcon name={skill} />{skill}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
