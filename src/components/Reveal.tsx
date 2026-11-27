import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}

/** Static container. Content is visible by default (no per-section entrances). */
export function Reveal({ children, className }: RevealProps) {
  return <div className={className}>{children}</div>;
}
