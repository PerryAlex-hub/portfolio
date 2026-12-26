import { skills } from "@/content/skills";

export function Skills() {
  return (
    <div className="block">
      <h2 className="section-title">What I build with</h2>
      <ul className="coins">
        {skills
          .flatMap(({ items }) => items)
          .map((item) => (
            <li key={item}>
              <span className="coin" data-part="coin" data-name={item} />
              {item}
            </li>
          ))}
      </ul>
    </div>
  );
}
