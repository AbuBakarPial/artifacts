import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { navSections } from "../data/content";
import { useActiveSection } from "../hooks/useActiveSection";

/**
 * Right-edge instrument rail — upgraded from a plain line to a full
 * measuring instrument: rolling ruler ticks driven by scroll, a live
 * scroll-percentage readout, the current section code, and a red
 * spring marker. Plus the current-section code on the left rail.
 */
export function Rails() {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 22, mass: 0.5 });
  const markerTop = useTransform(progress, (v) => `${v * 100}%`);

  // the ruler "rolls" as the page scrolls — measuring-tape physics
  const tapeY = useTransform(scrollY, (y) => `${-y * 0.45}px`);
  const pct = useTransform(progress, (v) => `${String(Math.round(v * 100)).padStart(3, "0")}%`);

  const active = useActiveSection();
  const current = navSections.find((s) => s.id === active);
  const [code, setCode] = useState("01");

  useEffect(() => {
    if (current) setCode(current.code);
  }, [current?.code]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="rails" aria-hidden="true">
      {/* left rail: current section code */}
      <div className="rails__left">
        <AnimatePresence mode="popLayout">
          <motion.span
            key={code}
            className="rails__code"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 8 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            {code}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* right rail: rolling ruler tape */}
      <div className="rails__tape">
        <motion.div className="rails__tape-inner" style={{ y: tapeY }} />
      </div>

      {/* scroll percentage readout */}
      <motion.span className="rails__pct">{pct}</motion.span>

      {/* red spring marker */}
      <motion.i className="rails__marker" style={{ top: markerTop }} />
    </div>
  );
}
