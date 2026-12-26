import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Room } from "@/components/layout/Room";
import { ProjectLink } from "@/components/projects/ProjectLink";
import { ProjectStation } from "@/components/projects/ProjectStation";
import { findProject, nextProject, projects, roomOf } from "@/content/projects";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = findProject((await params).slug);
  return { title: project?.name, description: project?.summary };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = findProject((await params).slug);
  if (!project) notFound();
  const next = nextProject(project.slug);
  const [main, ...others] = project.links;
  const color = roomOf(project.group);

  return (
    <>
      <Room color={color} className="project-opening">
        <ProjectStation project={project} heading="h1">
          <ProjectLink link={main} className="button" />
          {others.map((link) => (
            <ProjectLink key={link.href} link={link} className="text-link" />
          ))}
          <Link className="text-link" href="/work">
            All projects
          </Link>
        </ProjectStation>
      </Room>
      <Room color={color === "stone" ? "pine" : "stone"}>
        <div className="block">
          <h2 className="section-title">How it works</h2>
          <p className="my-part">
            <span className="kicker">My part</span> {project.role}
          </p>
          <ol className="roles points">
            {project.points.map(({ title, text }) => (
              <li key={title} data-part="role">
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <Link className="big-link" href={`/work/${next.slug}`}>
            Next: {next.name}
          </Link>
        </div>
      </Room>
    </>
  );
}
