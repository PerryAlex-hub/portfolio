"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { navigation, profile } from "@/content/profile";

export function Menu() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    const dismiss = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    addEventListener("keydown", dismiss, { signal: controller.signal });
    document.documentElement.dataset.menu = "open";
    return () => {
      controller.abort();
      delete document.documentElement.dataset.menu;
    };
  }, [open]);

  return (
    <div className="menu">
      <button
        className="menu-button"
        type="button"
        aria-expanded={open}
        aria-controls="menu-panel"
        onClick={() => setOpen(!open)}
      >
        {open ? "Close" : "Menu"}
      </button>
      <div className="menu-panel" id="menu-panel" data-wall="graphite" inert={!open}>
        <nav aria-label="Menu">
          {navigation.map(({ label, href }) => (
            <Link key={href} href={href} onClick={close}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="menu-links">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
}
