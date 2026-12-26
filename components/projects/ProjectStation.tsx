import type { ReactNode } from "react";
import type { Project } from "@/content/projects";
import { ProjectScreen } from "./ProjectScreen";
import { Stack } from "./Stack";

type ProjectStationProps = { project: Project; heading: "h1" | "h2"; children: ReactNode };

export function ProjectStation({ project, heading: Heading, children }: ProjectStationProps) {
  return (
    <article className="project">
      <ProjectScreen project={project} part="project" />
      <div className="project-copy">
        <p className="kicker">{project.kind}</p>
        <Heading>{project.name}</Heading>
        <p>{project.summary}</p>
        <Stack items={project.stack} />
        <div className="actions">{children}</div>
      </div>
    </article>
  );
}
