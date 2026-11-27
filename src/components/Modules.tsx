import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { skillGroups } from "../data/content";
import { Section } from "./Section";
import { Reveal } from "./Reveal";

const pad = (n: number) => String(n).padStart(2, "0");

export function Modules() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section
      id="modules"
      code="[04] // modules"
      ghost="Modules"
      title={<>Capability<br />modules</>}
      note="Six loaded modules — tap any header to expand its manifest."
    >
      <div>
        {skillGroups.map((g, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={g.id} delay={i * 0.04}>
              <div className={`module${isOpen ? " is-open" : ""}`}>
                <button
                  className="module__head"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`module-${g.id}`}
                >
                  <span className="module__id">MOD-{pad(i + 1)}</span>
                  <span className="module__title">{g.title}</span>
                  <span className="module__count">
                    {String(g.skills.length).padStart(2, "0")} entries
                  </span>
                  <span className="module__x" aria-hidden="true" />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`module-${g.id}`}
                      className="module__panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="module__chips">
                        {g.skills.map((s, j) => (
                          <motion.span
                            key={s}
                            className="chip"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.05 + j * 0.035, duration: 0.3 }}
                          >
                            {s}
                          </motion.span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
