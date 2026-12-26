import { awards } from "@/content/experience";

export function Awards() {
  return (
    <div className="block">
      <h2 className="section-title">Hackathons</h2>
      <ul className="awards">
        {awards.map(({ place, event, project, year }) => (
          <li key={event}>
            <div className="award-trophy" data-part="trophy" data-name={place.startsWith("Third") ? "3" : "1"} aria-hidden="true" />
            <h3>{place}</h3>
            <p className="kicker">
              {event}, {year}
            </p>
            <p>{project}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
