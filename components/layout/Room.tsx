import type { ReactNode } from "react";
import type { WallColor } from "@/lib/machine/core/palette";

type RoomProps = { color: WallColor; id?: string; className?: string; children: ReactNode };

export function Room({ color, id, className = "", children }: RoomProps) {
  return (
    <section className={`room ${className}`} data-room={color} id={id}>
      {children}
    </section>
  );
}
