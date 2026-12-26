"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { finishLoading, reportLoading } from "@/lib/page/loading";
import type { Machine as KineticMachine } from "@/lib/machine/createMachine";

export function Machine() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [machine, setMachine] = useState<KineticMachine | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const controller = new AbortController();
    const { signal } = controller;

    const mount = async () => {
      const [{ createMachine }] = await Promise.all([
        import("@/lib/machine/createMachine"),
        document.fonts.ready,
      ]);
      reportLoading(30);
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const created = await createMachine(canvas, still);
      if (signal.aborted) return created.dispose();
      signal.addEventListener("abort", created.dispose);
      addEventListener("scroll", created.wake, { passive: true, signal });
      addEventListener("pointermove", created.follow, { passive: true, signal });
      setMachine(created);
    };

    mount().catch(() => {
      document.documentElement.dataset.machine = "failed";
      finishLoading();
    });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !machine) return;
    const controller = new AbortController();
    const { signal } = controller;
    let size = "";

    const refit = () => {
      machine.prepare().then(() => !signal.aborted && fit(), () => {});
    };

    const fit = () => {
      const next = [document.documentElement.clientWidth, canvas.clientHeight, document.body.scrollHeight].join();
      if (next === size) return;
      machine.build(size !== "" || scrollY > innerHeight);
      size = next;
    };
    const sizing = new ResizeObserver(refit);
    const toggle = () => (document.hidden ? machine.stop() : machine.start());

    machine
      .prepare((share) => reportLoading(40 + share * 45))
      .then(async () => {
        if (signal.aborted) return;
        fit();
        await machine.warm();
        if (signal.aborted) return;
        finishLoading();
        sizing.observe(document.body);
        document.addEventListener("visibilitychange", toggle, { signal });
        toggle();
        document.documentElement.dataset.machine = "ready";
      })
      .catch(finishLoading);

    return () => {
      controller.abort();
      sizing.disconnect();
      machine.stop();
      delete document.documentElement.dataset.machine;
    };
  }, [machine, pathname]);

  return (
    <div className="machine" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
