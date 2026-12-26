import type { ReactNode } from "react";
import { profile } from "@/content/profile";
import { resume, type ResumeEntry } from "@/content/resume";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h3>{title}</h3>
      {children}
    </section>
  );
}

function Entry({ title, place, period, href, points }: ResumeEntry) {
  return (
    <div className="sheet-entry">
      <h4>
        {href ? (
          <a href={href} target="_blank" rel="noopener noreferrer">
            {title}
          </a>
        ) : (
          title
        )}
        <span>{place}</span>
      </h4>
      {period && <p className="sheet-period">{period}</p>}
      <ul>
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </div>
  );
}

export function ResumeSheet() {
  return (
    <article className="sheet">
      <header>
        <h2>{profile.name}</h2>
        <p>
          {resume.title}, {profile.location}
        </p>
        <p className="sheet-contact">
          {resume.contact.map(({ label, href }) => (
            <a key={href} href={href} target="_blank" rel="noopener noreferrer">
              {label}
            </a>
          ))}
        </p>
      </header>
      <Section title="Summary">
        <p>{resume.summary}</p>
      </Section>
      <Section title="Experience">
        {resume.experience.map((entry) => (
          <Entry key={entry.place} {...entry} />
        ))}
      </Section>
      <Section title="Projects">
        {resume.projects.map((entry) => (
          <Entry key={entry.title} {...entry} />
        ))}
      </Section>
      <Section title="Awards">
        <ul>
          {resume.awards.map((award) => (
            <li key={award}>{award}</li>
          ))}
        </ul>
      </Section>
      <Section title="Technical skills">
        <dl>
          {resume.skills.map(({ area, items }) => (
            <div key={area}>
              <dt>{area}</dt>
              <dd>{items}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section title="Education">
        <Entry {...resume.education} />
      </Section>
    </article>
  );
}
