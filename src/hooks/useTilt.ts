import { useState, type PointerEvent } from "react";
import { useMotionValue, useSpring } from "framer-motion";

/**
 * Shared 3D pointer tilt + cursor-spotlight positioning.
 * Sets --mx/--my CSS vars on the element for CSS radial-gradient glows.
 * Returns framer motion values for rotateX/rotateY — spread `style` and
 * the two pointer handlers onto the same motion element.
 */
export function useTilt(enabled: boolean, maxDeg = 1.8) {
  const [fine] = useState(
    () => typeof window === "undefined" || window.matchMedia("(pointer: fine)").matches
  );
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 160, damping: 18, mass: 0.4 });
  const rotateY = useSpring(ry, { stiffness: 160, damping: 18, mass: 0.4 });

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (!enabled || !fine) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    const py = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    ry.set(Math.max(-1, Math.min(1, px)) * maxDeg);
    rx.set(Math.max(-1, Math.min(1, py)) * -maxDeg);
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const onPointerLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return { rotateX, rotateY, onPointerMove, onPointerLeave };
}
