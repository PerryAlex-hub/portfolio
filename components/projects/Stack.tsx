import { TechnologyIcon } from "@/components/ui/TechnologyIcon";
import type { Technology } from "@/content/technologies";

export function Stack({ items }: { items: Technology[] }) {
  return (
    <ul className="stack" aria-label="Built with">
      {items.map((technology) => (
        <li key={technology}>
          <TechnologyIcon name={technology} />
          {technology}
        </li>
      ))}
    </ul>
  );
}
