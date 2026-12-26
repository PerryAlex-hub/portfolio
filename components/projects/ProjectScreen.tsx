import Image from "next/image";
import type { Project } from "@/content/projects";

type ProjectScreenProps = { project: Project; part: "project" | "tile" };

export function ProjectScreen({ project: { slug, name, screen }, part }: ProjectScreenProps) {
  return (
    <div className={`${part}-screen`} data-part={part} data-name={slug}>
      {screen.kind === "code" ? (
        <pre>{screen.code}</pre>
      ) : (
        <Image
          src={screen.src}
          alt={`${name} on screen`}
          width={2400}
          height={1518}
        />
      )}
    </div>
  );
}
