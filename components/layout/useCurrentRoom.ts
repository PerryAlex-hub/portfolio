import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const TOP_STRIP = { rootMargin: "-36px 0px -95% 0px" };

export function useCurrentRoom() {
  const pathname = usePathname();
  const [color, setColor] = useState<string>();

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const current = entries.find(({ isIntersecting }) => isIntersecting);
      if (current) setColor((current.target as HTMLElement).dataset.room);
    }, TOP_STRIP);
    document.querySelectorAll("[data-room]").forEach((room) => observer.observe(room));
    return () => observer.disconnect();
  }, [pathname]);

  return color;
}
