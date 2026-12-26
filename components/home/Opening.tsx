import Link from "next/link";
import { Room } from "@/components/layout/Room";
import { profile } from "@/content/profile";

export function Opening() {
  const [firstName] = profile.name.split(" ");

  return (
    <Room color="stone" className="opening">
      <div
        className="opening-name"
        data-part="letters"
        data-name={firstName.toUpperCase()}
        aria-hidden="true"
      />
      <div className="opening-copy">
        <h1>
          {profile.headline.map((line) => (
            <span key={line}>{line} </span>
          ))}
        </h1>
        <div>
          <p>{profile.intro}</p>
          <div className="actions">
            <Link className="button" href="/work">
              See my work
            </Link>
            <Link className="text-link" href="/resume">
              Read my résumé
            </Link>
          </div>
        </div>
      </div>
    </Room>
  );
}
