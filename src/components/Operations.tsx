import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { projects, type Project } from "../data/content";
import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { useTilt } from "../hooks/useTilt";

function useIsWide(): boolean {
  const [wide, setWide] = useState(() =>
    typeof window === "undefined" ? true : window.matchMedia("(min-width: 901px)").matches
  );
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 901px)");
    const onChange = (e: MediaQueryListEvent) => setWide(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return wide;
}

function StackCard({
  project,
  index,
  total,
  progress,
  wide,
}: {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
  wide: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const tilt = useTilt(wide);

  // once the NEXT card starts covering this one, shrink + dim it
  const start = total > 1 ? (index + 1) / total : 2;
  const scale = useTransform(progress, [start - 0.18, start + 0.05], [1, 0.93]);
  const brightness = useTransform(progress, [start - 0.18, start + 0.05], [1, 0.55]);
  const filter = useTransform(brightness, (b) => `brightness(${b})`);

  return (
    <motion.div
      ref={ref}
      className="casefile"
      style={{
        scale,
        filter,
        rotateX: tilt.rotateX,
        rotateY: tilt.rotateY,
        transformPerspective: 1200,
        top: `calc(var(--nav-h) + 20px + ${index * 14}px)`,
        zIndex: index + 1,
      }}
      onPointerMove={tilt.onPointerMove}
      onPointerLeave={tilt.onPointerLeave}
    >
      <div className="casefile__top">
        <span className="casefile__file">{project.file}</span>
        <span>{project.category}</span>
        <span>{project.year}</span>
        <span className="casefile__stamp">{project.impact}</span>
      </div>

      <h3 className="casefile__title">{project.title}</h3>
      <p className="casefile__desc">{project.description}</p>

      <div className="casefile__cols">
        <div>
          <p className="casefile__sub">// Field notes</p>
          <ul className="casefile__list">
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="casefile__sub">// Stack</p>
          <div className="casefile__tech">
            {project.tech.map((t) => (
              <span className="chip" key={t}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Operations() {
  const containerRef = useRef<HTMLDivElement>(null);
  const wide = useIsWide();
  const zero = useMotionValue(0);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  const progress = wide ? scrollYProgress : zero;

  return (
    <Section
      id="operations"
      code="[02] // operations"
      ghost="Operations"
      title={<>Case<br />files</>}
      note="Selected systems built for government institutions — serving millions of citizens."
    >
      <Reveal>
        <div className="stack" ref={containerRef}>
          {projects.map((p, i) => (
            <StackCard
              key={p.file}
              project={p}
              index={i}
              total={projects.length}
              progress={progress}
              wide={wide}
            />
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
