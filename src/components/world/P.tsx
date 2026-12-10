"use client";

import type { ReactNode } from "react";
import { toon } from "./toon";

/** A soft clay mesh. `line` is kept for compatibility and ignored (no outlines in the clay look). */
export function P({
  children,
  color,
  emissive,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  line,
  ...props
}: { children: ReactNode; color: string; emissive?: string; line?: number } & Omit<
  React.ComponentProps<"mesh">,
  "children"
>) {
  return (
    <mesh castShadow receiveShadow material={toon(color, emissive)} {...props}>
      {children}
    </mesh>
  );
}
