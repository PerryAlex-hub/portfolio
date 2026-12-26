import { experience } from "@/content/experience";

export function Roles({ detailed = false }: { detailed?: boolean }) {
  return (
    <ol className="roles">
      {experience.map(({ company, role, period, summary, highlights }) => (
        <li key={company} data-part="role">
          <h3>{company}</h3>
          <div>
            <p className="role-title">{role}</p>
            <p className="kicker">{period}</p>
            <p>{summary}</p>
            {detailed && (
              <ul className="highlights">
                {highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
