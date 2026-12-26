import { iconPath, type Technology } from "@/content/technologies";

export function TechnologyIcon({ name }: { name: Technology }) {
  return (
    <svg className="technology-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={iconPath(name)} />
    </svg>
  );
}
