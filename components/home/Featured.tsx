import Link from "next/link";
import { Room } from "@/components/layout/Room";
import { ProjectLink } from "@/components/projects/ProjectLink";
import { ProjectStation } from "@/components/projects/ProjectStation";
import { featured, projects } from "@/content/projects";

export function Featured() {
  return (
    <Room color="pine" className="featured">
      {featured.map((project) => (
        <ProjectStation key={project.slug} project={project} heading="h2">
          <Link className="button" href={`/work/${project.slug}`}>
            How it works
          </Link>
          <ProjectLink link={project.links[0]} className="text-link" />
        </ProjectStation>
      ))}
      <Link className="big-link" href="/work">
        See all {projects.length} projects
      </Link>
    </Room>
  );
}
