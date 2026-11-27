import { AnimatePresence, motion } from "framer-motion";
import { navSections, profile } from "../data/content";
import { useActiveSection } from "../hooks/useActiveSection";

/** Live section-marker strip pinned under the nav — "0X // NAME". */
export function MarkerStrip() {
  const active = useActiveSection();
  const current = navSections.find((s) => s.id === active) ?? navSections[0];

  return (
    <div className="markerstrip" aria-hidden="true">
      <div className="markerstrip__left">
        <span className="markerstrip__code">{current.code}</span>
        <span className="markerstrip__sep">/</span>
        <AnimatePresence mode="popLayout">
          <motion.span
            key={current.id}
            className="markerstrip__name"
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -14, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {current.label}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="markerstrip__right">
        {profile.alias}://OPS — {profile.coordinates}
      </span>
    </div>
  );
}
