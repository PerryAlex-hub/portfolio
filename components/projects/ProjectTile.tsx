import Link from "next/link";
import type { Project } from "@/content/projects";
import { ProjectScreen } from "./ProjectScreen";

export function ProjectTile({ project }: { project: Project }) {
  return (
    <li>
      <Link className="tile" href={`/work/${project.slug}`}>
        <ProjectScreen project={project} part="tile" />
        <h3>{project.name}</h3>
        <p>{project.kind}</p>
      </Link>
    </li>
  );
}
