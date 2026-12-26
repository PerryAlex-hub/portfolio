"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { Logo } from "@/components/brand/Logo";
import { limitLoading } from "@/lib/page/loading";

const CLOSING_TIME = 460;

function findPageLink(event: MouseEvent) {
  const modified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;
  if (modified || !(event.target instanceof Element)) return null;
  const link = event.target.closest("a");
  if (!link || link.target || link.hasAttribute("download") || link.origin !== location.origin) return null;
  return link.pathname === location.pathname ? null : link;
}

export function Curtain() {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(limitLoading, []);

  useEffect(() => {
    delete document.documentElement.dataset.curtain;
  }, [pathname]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const leave = (event: MouseEvent) => {
      const link = findPageLink(event);
      if (!link) return;
      event.preventDefault();
      document.documentElement.dataset.curtain = "closing";
      clearTimeout(timer);
      timer = window.setTimeout(() => router.push(link.pathname + link.hash), CLOSING_TIME);
    };
    document.addEventListener("click", leave, true);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("click", leave, true);
    };
  }, [router]);

  return (
    <div className="curtain" aria-hidden="true">
      <Logo className="curtain-logo" />
      <div className="curtain-line" />
      <div className="curtain-count" />
    </div>
  );
}
