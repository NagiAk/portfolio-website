"use client";

import React from "react";
import SectionHeading from "./section-heading";
import Project from "./project";
import Flagship from "./flagship";
import { neurobaseProject, projectsData, taqrirProject } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";

export default function Projects() {
  const { ref } = useSectionInView("Projects", 0.05);

  return (
    <section
      ref={ref}
      id="projects"
      className="mx-auto w-full max-w-[1120px] scroll-mt-28 px-5 py-20 sm:px-10"
    >
      <SectionHeading number="02">Selected Work</SectionHeading>

      <div className="space-y-10">
        <Flagship project={taqrirProject} />
        <Flagship project={neurobaseProject} />
      </div>

      <div className="mb-2 mt-20 font-mono text-xs uppercase tracking-[0.18em] text-muted">
        Earlier projects
      </div>
      <div>
        {projectsData.map((project, index) => (
          <Project key={index} index={index} {...project} />
        ))}
      </div>
    </section>
  );
}
