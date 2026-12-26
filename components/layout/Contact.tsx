import Link from "next/link";
import { profile } from "@/content/profile";

export function Contact() {
  return (
    <footer className="room contact" data-room="graphite" id="contact">
      <div className="contact-bell" data-part="bell" aria-hidden="true" />
      <h2>Got an idea? Let&apos;s build it.</h2>
      <a className="contact-email" href={`mailto:${profile.email}`}>
        {profile.email}
      </a>
      <div className="contact-links">
        <span>{profile.location}</span>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <Link href="/resume">Résumé</Link>
      </div>
    </footer>
  );
}
