import type { ReactNode } from "react";
import { motion } from "framer-motion";

interface SectionProps {
  id: string;
  code: string;
  title: ReactNode;
  note?: string;
  children: ReactNode;
  ghost?: string;
}

/** Numbered full-width section band + content column. */
export function Section({ id, code, title, note, children, ghost }: SectionProps) {
  return (
    <section className="section" id={id}>
      {ghost && (
        <div className="ghost" aria-hidden="true">
          {ghost}
        </div>
      )}
      <div className="sechead">
        <div className="wrap sechead__inner">
          <span className="sechead__code">{code}</span>
          <h2 className="sechead__name">
            <span className="clip">
              <motion.span
                className="clip__inner"
                initial={{ y: "112%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                {title}
              </motion.span>
            </span>
          </h2>
          {note && <p className="sechead__note">{note}</p>}
        </div>
      </div>
      <div className="wrap section__content">{children}</div>
    </section>
  );
}
