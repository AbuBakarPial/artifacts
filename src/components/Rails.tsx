import { motion, useScroll, useSpring, useTransform } from "framer-motion";

/** Side hairlines with the rolling ruler, scroll % readout and marker. */
export function Rails() {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 22, mass: 0.5 });
  const markerTop = useTransform(progress, (v) => `${v * 100}%`);
  const tapeY = useTransform(scrollY, (y) => `${-y * 0.45}px`);
  const pct = useTransform(progress, (v) => `${String(Math.round(v * 100)).padStart(3, "0")}%`);

  return (
    <div className="rails" aria-hidden="true">
      <div className="rails__tape">
        <motion.div className="rails__tape-inner" style={{ y: tapeY }} />
      </div>
      <motion.span className="rails__pct">{pct}</motion.span>
      <motion.i className="rails__marker" style={{ top: markerTop }} />
    </div>
  );
}
