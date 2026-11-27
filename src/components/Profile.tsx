import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { Cloud, Server, Shield, Smartphone } from "lucide-react";
import { capabilities, profile, stats } from "../data/content";
import { Reveal } from "./Reveal";
import { useTilt } from "../hooks/useTilt";
function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setN(value);
      return;
    }
    const controls = animate(0, value, {
      type: "spring",
      stiffness: 55,
      damping: 14,
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

const CAP_ICONS: Record<string, typeof Cloud> = {
  "CAP-01": Cloud,
  "CAP-02": Shield,
  "CAP-03": Smartphone,
  "CAP-04": Server,
};

function BentoCell({
  wide,
  children,
  enabled,
}: {
  wide?: boolean;
  children: React.ReactNode;
  enabled: boolean;
}) {
  const tilt = useTilt(enabled);
  return (
    <motion.div
      className={`bcell${wide ? " bcell--w2" : ""}`}
      style={{
        rotateX: tilt.rotateX,
        rotateY: tilt.rotateY,
        transformPerspective: 900,
      }}
      onPointerMove={tilt.onPointerMove}
      onPointerLeave={tilt.onPointerLeave}
    >
      {children}
    </motion.div>
  );
}

export function Profile() {
  const [finePointer] = useState(
    () => typeof window === "undefined" || window.matchMedia("(pointer: fine)").matches
  );

  return (
    <section className="section" id="profile">
      <div className="wrap sechead">
        <h2 className="sechead__name">About</h2>
        <p className="sechead__note">What I do, and what I have shipped</p>
      </div>
      <div className="wrap section__content">
          <Reveal>
            <div className="prose">
              <p>
                Versatile, highly technical IT professional with expertise spanning{" "}
                <b>full-stack mobile development</b>, <b>cloud infrastructure</b>{" "}
                <span className="u-amber">(Oracle OCI / APEX)</span> and{" "}
                <b>offensive security</b>. Proven record of designing robust application
                architectures while simultaneously managing complex server environments.
              </p>
              <p>
                Currently serving as <b>Assistant Software Engineer at the Ministry of
                Home Affairs</b> — developing citizen-facing mobile applications,
                hardening government infrastructure and delivering enterprise-grade
                digital transformation.
              </p>
            </div>
          </Reveal>

        {/* bento bay — full-width asymmetric module grid */}
        <div className="bento">
        <BentoCell wide enabled={finePointer}>
          <div className="bcell__value">
            <Counter value={stats[0].value} suffix={stats[0].suffix} />
          </div>
          <div className="bcell__label">{stats[0].label}</div>
          <div className="bcell__foot">
            <span className="led" style={{ width: 8, height: 8, borderRadius: 0, background: "var(--accent)", display: "inline-block" }} />
            <span>Since 2022</span>
          </div>
        </BentoCell>

        <BentoCell enabled={finePointer}>
          <div className="bcell__value">
            <Counter value={stats[1].value} suffix={stats[1].suffix} />
          </div>
          <div className="bcell__label">{stats[1].label}</div>
        </BentoCell>

        <BentoCell enabled={finePointer}>
          <div className="bcell__value">
            <Counter value={stats[2].value} suffix={stats[2].suffix} />
          </div>
          <div className="bcell__label">{stats[2].label}</div>
        </BentoCell>

        {capabilities.map((c, i) => {
          const Icon = CAP_ICONS[c.code];
          return (
            <BentoCell
              key={c.code}
              wide={i === 0 || i === 3}
              enabled={finePointer}
            >
              <span className="bcell__code">{c.code}</span>
              <Icon className="bcell__icon" size={16} strokeWidth={1.5} />
              <span className="bcell__title">{c.title}</span>
              <span className="bcell__desc">{c.description}</span>
            </BentoCell>
          );
        })}

        <BentoCell wide enabled={finePointer}>
          <div className="bcell__value bcell__value--sm">
            <Counter value={stats[3].value} suffix={stats[3].suffix} />
          </div>
          <div className="bcell__label">{stats[3].label}</div>
          <div className="bcell__foot">
            <span>{profile.location}</span>
          </div>
        </BentoCell>
      </div>
      </div>
    </section>
  );
}
