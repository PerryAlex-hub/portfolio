import type { ProjectLink as Link } from "@/content/projects";

type ProjectLinkProps = { link: Link; className: string };

export function ProjectLink({ link, className }: ProjectLinkProps) {
  return (
    <a className={className} href={link.href} target="_blank" rel="noopener noreferrer">
      {link.label}
    </a>
  );
}
