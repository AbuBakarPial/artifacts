import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { experience } from "../data/content";
import { Section } from "./Section";
import { Reveal } from "./Reveal";

export function ServiceLog() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.72", "end 0.55"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <Section
      id="service-log"
      code="[03] // service log"
      ghost="Service log"
      title={<>Service<br />record</>}
      note="Four years of deployments across government, enterprise and training."
    >
      <div className="log" ref={ref}>
        <motion.div className="log__progress" style={{ scaleY }} />
        {experience.map((e, i) => (
          <Reveal key={e.role + e.org} delay={i * 0.05}>
            <div className={`log__item${e.current ? " is-current" : ""}`}>
              <span className="log__dot" />
              <div className="log__head">
                <span className="log__period">{e.period}</span>
                {e.current && <span className="log__badge">Active duty</span>}
              </div>
              <h3 className="log__role">{e.role}</h3>
              <div className="log__org">
                {e.org} — {e.location}
              </div>
              <ul className="log__list">
                {e.log.map((entry) => (
                  <li key={entry}>{entry}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
