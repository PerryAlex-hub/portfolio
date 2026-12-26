import Link from "next/link";
import { DownloadResume } from "@/components/resume/DownloadResume";
import { education } from "@/content/experience";

export function Education() {
  const { degree, school, period, coursework } = education;

  return (
    <div className="block education">
      <h2 className="section-title">Education</h2>
      <div>
        <h3>{degree}</h3>
        <p className="kicker">
          {school}, {period}
        </p>
        <p>{coursework.join(", ")}</p>
        <div className="actions">
          <Link className="button" href="/resume">
            Read my résumé
          </Link>
          <DownloadResume className="text-link" />
        </div>
      </div>
    </div>
  );
}
