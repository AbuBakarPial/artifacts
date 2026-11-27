import { useEffect } from "react";
import { motion } from "framer-motion";
import { profile } from "../data/content";

const EASE = [0.22, 1, 0.36, 1] as const;
const WIPE = [0.76, 0, 0.24, 1] as const;

/** Intro loader — one first-run moment, gone in ~1.4s. */
export function Intro({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onDone();
      return;
    }
    window.dispatchEvent(new Event("boot:lock"));
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(onDone, 1500);
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = "";
      window.dispatchEvent(new Event("boot:unlock"));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div
      className="intro"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.6, ease: WIPE }}
      aria-hidden="true"
    >
      <motion.p
        className="intro__name"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        {profile.name}
      </motion.p>
      <motion.p
        className="intro__sub"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.25, ease: EASE }}
      >
        Software engineer — Dhaka, Bangladesh
      </motion.p>
      <motion.div className="intro__bar">
        <motion.i
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, ease: EASE }}
        />
      </motion.div>
    </motion.div>
  );
}
