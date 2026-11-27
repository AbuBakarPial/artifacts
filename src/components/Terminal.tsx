import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

interface Line {
  kind: "cmd" | "out";
  text: string;
}

const SCRIPT: Line[] = [
  { kind: "cmd", text: "whoami" },
  { kind: "out", text: "md.abu_bakar_siddique — \"abs\"" },
  { kind: "cmd", text: "current_post --org" },
  { kind: "out", text: "Assistant Software Engineer — Ministry of Home Affairs" },
  { kind: "cmd", text: "focus --list" },
  { kind: "out", text: "cloud architecture / offensive security / flutter" },
  { kind: "cmd", text: "status --ops" },
  { kind: "out", text: "OPEN_TO_WORK — all systems operational" },
];

const TYPE_MS = 34;
const OUT_MS = 240;

/** Auto-playing shell session in the hero. Re-runnable from the title bar. */
export function Terminal({ started }: { started: boolean }) {
  const reduce = useReducedMotion();
  const [lines, setLines] = useState<Line[]>([]);
  const [partial, setPartial] = useState("");
  const [running, setRunning] = useState(false);
  const runRef = useRef<() => void>(() => {});
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const schedule = (fn: () => void, ms: number) => {
      timers.current.push(window.setTimeout(fn, ms));
    };

    const run = () => {
      timers.current.forEach(window.clearTimeout);
      timers.current = [];
      setLines([]);
      setPartial("");
      setRunning(true);

      let delay = 300;
      SCRIPT.forEach((line, idx) => {
        if (line.kind === "out") {
          schedule(() => {
            setLines((l) => [...l, line]);
          }, delay);
          delay += OUT_MS;
        } else {
          // type the command character by character
          for (let c = 1; c <= line.text.length; c++) {
            schedule(() => setPartial(line.text.slice(0, c)), delay);
            delay += TYPE_MS;
          }
          schedule(() => {
            setLines((l) => [...l, line]);
            setPartial("");
          }, delay + 60);
          delay += 60;
        }
        if (idx === SCRIPT.length - 1) {
          schedule(() => setRunning(false), delay);
        }
      });
    };
    runRef.current = run;

    if (started) {
      if (reduce) {
        setLines(SCRIPT);
        setRunning(false);
      } else {
        run();
      }
    }
    return () => timers.current.forEach(window.clearTimeout);
  }, [started, reduce]);

  return (
    <div className="term" aria-label="Terminal session">
      <div className="term__bar">
        <div className="term__dots">
          <i />
          <i />
          <i />
        </div>
        <span>abs@dhaka: ~</span>
        <button
          className="mono"
          style={{ color: "#8c99ad", fontSize: "0.6rem" }}
          onClick={() => runRef.current()}
        >
          re-run
        </button>
      </div>
      <div className="term__body">
        {lines.map((l, i) =>
          l.kind === "cmd" ? (
            <div className="cmd" key={i}>
              {l.text}
            </div>
          ) : (
            <div className="out" key={i}>
              <span className={l.text.includes("OPEN_TO_WORK") ? "hi" : ""}>{l.text}</span>
            </div>
          )
        )}
        {running && (
          <div className="cmd">
            {partial}
            <span className="caret" />
          </div>
        )}
        {!running && (
          <div className="cmd">
            <span className="caret" />
          </div>
        )}
      </div>
      <div className="term__hint">// live session — {reduce ? "static" : "auto-typed"}</div>
    </div>
  );
}
