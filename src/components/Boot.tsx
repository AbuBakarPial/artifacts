import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const LINES = [
  "ABS//OPS kernel v2.0.0 — init sequence",
  "[ok] loading identity ....... MD_ABU_BAKAR_SIDDIQUE",
  "[ok] mounting modules ....... cloud / security / flutter",
  "[ok] verifying credentials .. 10/10 trusted",
  "[ok] establishing uplink .... DHAKA / 23.8103N 90.4125E",
  "access granted. welcome, operator.",
];

const HIGHLIGHT = /^access granted/;

export function Boot({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion();
  const [chars, setChars] = useState(0);
  const doneRef = useRef(false);

  const full = LINES.join("\n");
  const total = full.length;

  const finish = () => {
    if (!doneRef.current) {
      doneRef.current = true;
      onDone();
    }
  };

  useEffect(() => {
    if (reduce) {
      finish();
      return;
    }
    document.body.style.overflow = "hidden";
    window.dispatchEvent(new Event("boot:lock"));
    const iv = window.setInterval(() => {
      setChars((c) => {
        if (c >= total) {
          window.clearInterval(iv);
          window.setTimeout(finish, 420);
          return c;
        }
        return c + 3;
      });
    }, 16);
    return () => {
      document.body.style.overflow = "";
      window.dispatchEvent(new Event("boot:unlock"));
      window.clearInterval(iv);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // render nothing once the parent removes us; this guards reduced motion
  if (reduce) return null;

  // map char count -> styled lines
  let remaining = chars;
  const rendered = LINES.map((line) => {
    const take = Math.max(0, Math.min(line.length, remaining));
    remaining -= take;
    return { text: line.slice(0, take), done: take >= line.length, line };
  });

  return (
    <motion.div
      className="boot"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
      aria-hidden="true"
    >
      <button className="boot__skip" onClick={finish} tabIndex={-1}>
        Skip intro
      </button>
      <div className="boot__log">
        {rendered.map(({ text, done, line }, i) => {
          const isLast = i === LINES.length - 1;
          const cls = HIGHLIGHT.test(line) ? "key" : done && line.startsWith("[ok]") ? "ok" : "";
          return (
            <div key={i} className={cls}>
              {text || "\u00A0"}
              {!done && text.length > 0 && text.length < line.length && (
                <span className="caret" style={{ display: "inline-block", width: 8, height: "0.95em", background: "#166534", verticalAlign: "text-bottom" }} />
              )}
              {isLast && done && " _"}
            </div>
          );
        })}
      </div>
      <div className="boot__bar">
        <motion.i
          initial={{ scaleX: 0 }}
          animate={{ scaleX: chars / total }}
          transition={{ ease: "linear", duration: 0.05 }}
        />
      </div>
    </motion.div>
  );
}
