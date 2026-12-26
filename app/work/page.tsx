import type { Metadata } from "next";
import { PageName } from "@/components/layout/PageName";
import { Room } from "@/components/layout/Room";
import { ProjectTile } from "@/components/projects/ProjectTile";
import { projectGroups, projects } from "@/content/projects";

export const metadata: Metadata = { title: "Work" };

export default function WorkPage() {
  return projectGroups.map(({ id, title, color }, index) => (
    <Room key={id} color={color}>
      {index === 0 && (
        <PageName word="Work" intro={`${projects.length} projects. Pick one to see how it works.`}>
          <nav aria-label="Kinds of work">
            {projectGroups.map((group) => (
              <a key={group.id} className="text-link" href={`#${group.id}`}>
                {group.title}
              </a>
            ))}
          </nav>
        </PageName>
      )}
      <div className="block" id={id}>
        <h2 className="section-title">{title}</h2>
        <ul className="tiles">
          {projects
            .filter(({ group }) => group === id)
            .map((project) => (
              <ProjectTile key={project.slug} project={project} />
            ))}
        </ul>
      </div>
    </Room>
  ));
}
