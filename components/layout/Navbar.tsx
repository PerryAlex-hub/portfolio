"use client";

import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { TechnologyIcon } from "@/components/ui/TechnologyIcon";
import { navigation, profile, socials } from "@/content/profile";
import { Menu } from "./Menu";
import { useCurrentRoom } from "./useCurrentRoom";

export function Navbar() {
  const room = useCurrentRoom();

  return (
    <header className="navbar" data-wall={room}>
      <Link className="navbar-name" href="/">
        <Logo className="navbar-logo" />
        <span>{profile.name}</span>
      </Link>
      <nav className="navbar-links" aria-label="Main">
        {navigation.map(({ label, href }) => (
          <Link key={href} href={href}>
            {label}
          </Link>
        ))}
      </nav>
      <ul className="socials">
        {socials.map(({ label, icon, href }) => (
          <li key={label}>
            <a href={href} aria-label={label} target="_blank" rel="noopener noreferrer">
              <TechnologyIcon name={icon} />
            </a>
          </li>
        ))}
      </ul>
      <Menu />
    </header>
  );
}
