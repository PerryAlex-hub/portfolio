"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const TARGETS = [
  ".section-title",
  ".project-copy > *",
  ".tile h3",
  ".tile p",
  ".roles > li > *",
  ".awards li > :not(.award-trophy)",
  ".education > div",
  ".big-link",
  ".my-part",
  ".sheet",
  ".contact h2",
  ".contact-email",
].join();

export function Reveals() {
  const pathname = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter(({ isIntersecting }) => isIntersecting)
          .forEach(({ target }, order) => {
            const element = target as HTMLElement;
            element.style.setProperty("--order", String(order));
            element.dataset.reveal = "shown";
            observer.unobserve(element);
          });
      },
      { rootMargin: "0px 0px -7% 0px" },
    );
    document.querySelectorAll<HTMLElement>(TARGETS).forEach((element) => {
      if (element.getBoundingClientRect().top < innerHeight) return;
      element.dataset.reveal = "waiting";
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
