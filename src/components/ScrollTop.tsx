import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUp } from "lucide-react";

/** Floating back-to-top with a circular scroll-progress ring. */
export function ScrollTop() {
  const { scrollY, scrollYProgress } = useScroll();
  const [show, setShow] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setShow(y > 640));

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          className="scrolltop"
          href="#top"
          aria-label="Back to top"
          initial={{ opacity: 0, scale: 0.6, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 12 }}
          transition={{ type: "spring", stiffness: 320, damping: 22 }}
        >
          <svg viewBox="0 0 48 48" aria-hidden="true">
            <circle className="scrolltop__track" cx="24" cy="24" r="21" />
            <motion.circle
              className="scrolltop__ring"
              cx="24"
              cy="24"
              r="21"
              style={{ pathLength: scrollYProgress }}
            />
          </svg>
          <ArrowUp size={15} strokeWidth={2.2} />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
