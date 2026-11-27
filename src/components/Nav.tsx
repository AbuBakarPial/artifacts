import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { navSections } from "../data/content";
import { useDhakaClock } from "../hooks/useDhakaClock";
import { useActiveSection } from "../hooks/useActiveSection";

export function Nav() {
  const clock = useDhakaClock();
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const [hidden, setHidden] = useState(false);

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 });

  // hide on scroll down, reveal on scroll up
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    if (y > prev && y > 180 && !open) setHidden(true);
    else setHidden(false);
  });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* page-read progress — fixed to viewport, outside the animated header */}
      <motion.div className="nav__progress" style={{ scaleX: progress }} />
      <motion.header
        className="nav"
        initial={false}
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="wrap nav__inner">
          <a className="nav__brand" href="#top" aria-label="Back to top">
            <b>ABS</b>://OPS <span>v2.0</span>
          </a>

          <nav aria-label="Sections">
            <ul className="nav__links">
              {navSections.map((s) => (
                <li key={s.id}>
                  <a
                    className={`nav__link${active === s.id ? " is-active" : ""}`}
                    href={`#${s.id}`}
                  >
                    {active === s.id && (
                      <motion.span
                        className="nav__pill"
                        layoutId="nav-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <i>{s.code}</i>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav__side">
            <span className="nav__clock">
              DHK <b>{clock}</b>
            </span>
            <button
              className="nav__kbd"
              onClick={() => window.dispatchEvent(new Event("abs:palette"))}
              aria-label="Open command palette (Ctrl+K)"
            >
              <span>⌘</span>K
            </button>
            <button
              className={`nav__burger${open ? " is-open" : ""}`}
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="nav__overlay"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            aria-label="Sections"
          >
            {navSections.map((s, i) => (
              <motion.a
                key={s.id}
                href={`#${s.id}`}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, x: -18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 + i * 0.05, duration: 0.3, ease: "easeOut" }}
              >
                <i>{s.code}</i>
                {s.label}
              </motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
