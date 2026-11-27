import { useRef, useState, type ReactNode, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface MagneticProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

/** Element leans toward the cursor and springs back. Fine pointers only. */
export function Magnetic({ children, strength = 0.15, className }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [fine] = useState(
    () => typeof window === "undefined" || window.matchMedia("(pointer: fine)").matches
  );
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 190, damping: 15, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 190, damping: 15, mass: 0.35 });

  const onMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  if (!fine) return <>{children}</>;

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x: sx, y: sy, display: "inline-block" }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </motion.div>
  );
}
