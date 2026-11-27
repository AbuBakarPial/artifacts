import { Fragment, lazy, Suspense, useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { Download, Mail } from "lucide-react";
import { profile } from "../data/content";
import { Terminal } from "./Terminal";
import { Magnetic } from "./Magnetic";

const GlobeScene = lazy(() =>
  import("./GlobeScene").then((m) => ({ default: m.GlobeScene }))
);

const ROLE_MS = 2600;
const EASE = [0.22, 1, 0.36, 1] as const;

function SplitChars({
  text,
  started,
  reduce,
  delay,
}: {
  text: string;
  started: boolean;
  reduce: boolean;
  delay: number;
}) {
  let charIndex = 0;
  const words = text.split(" ");
  return (
    <>
      {words.map((word, w) => (
        <Fragment key={w}>
          <span style={{ display: "inline-block", whiteSpace: "nowrap" }} aria-hidden="true">
            {word.split("").map((ch, i) => {
              const d = delay + charIndex++ * 0.03;
              return (
                <motion.span
                  key={i}
                  className="char"
                  initial={reduce ? false : { opacity: 0, y: "0.55em", rotateX: -75 }}
                  animate={
                    started || reduce
                      ? { opacity: 1, y: 0, rotateX: 0 }
                      : { opacity: 0, y: "0.55em", rotateX: -75 }
                  }
                  transition={{ duration: 0.65, delay: started ? d : 0, ease: EASE }}
                >
                  {ch}
                </motion.span>
              );
            })}
          </span>
          {w < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}

/** Hero — the official file cover. */
export function Hero({ started }: { started: boolean }) {
  const reduce = useReducedMotion();
  const [typed, setTyped] = useState("");
  const { scrollY } = useScroll();
  const scrollRef = useRef(0);

  useMotionValueEvent(scrollY, "change", (y) => {
    scrollRef.current = y;
  });

  useEffect(() => {
    if (!started) return;
    if (reduce) {
      setTyped(profile.roles[0]);
      return;
    }
    let i = 0;
    let deleting = false;
    let cur = 0;
    let timer = 0;

    const tick = () => {
      const full = profile.roles[i];
      if (!deleting) {
        cur += 1;
        setTyped(full.slice(0, cur));
        if (cur >= full.length) {
          deleting = true;
          timer = window.setTimeout(tick, ROLE_MS);
        } else {
          timer = window.setTimeout(tick, 55);
        }
      } else {
        cur -= 1;
        setTyped(full.slice(0, cur));
        if (cur <= 0) {
          deleting = false;
          i = (i + 1) % profile.roles.length;
          timer = window.setTimeout(tick, 250);
        } else {
          timer = window.setTimeout(tick, 26);
        }
      }
    };
    timer = window.setTimeout(tick, 400);
    return () => window.clearTimeout(timer);
  }, [started, reduce]);

  const anim = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 10 },
    animate:
      started || reduce
        ? { opacity: 1, y: 0 }
        : { opacity: 0, y: 10 },
    transition: { duration: 0.45, delay: started ? delay : 0, ease: EASE },
  });

  return (
    <section className="hero" id="top">
      <Suspense fallback={null}>
        <GlobeScene scrollRef={scrollRef} />
      </Suspense>
      <div className="hero__fade" />

      <div className="wrap cover">
        <div className="cover__body">
          <motion.p className="hero__kicker" {...anim(0.05)}>
            Ministry of Home Affairs — Dhaka, Bangladesh
          </motion.p>

          <motion.h1 className="display hero__name" aria-label={profile.name}>
            <span className="hero__name-line" aria-hidden="true">
              <SplitChars text="Md. Abu Bakar" started={started} reduce={!!reduce} delay={0.08} />
            </span>
            <span className="hero__name-line" aria-hidden="true">
              <em>
                <SplitChars text="Siddique" started={started} reduce={!!reduce} delay={0.62} />
              </em>
            </span>
          </motion.h1>

          <motion.p className="hero__role" {...anim(1.15)}>
            <span style={{ color: "var(--accent)" }}>&gt;_</span>
            <b>{typed || " "}</b>
            <span className="hero__caret" />
          </motion.p>

          <motion.p className="hero__lede" {...anim(1.25)}>
            Bridging <b>cloud infrastructure</b>, <b>mobile engineering</b> and{" "}
            <b>offensive security</b> to deliver enterprise-grade systems for government
            and private sectors.
          </motion.p>

          <motion.dl className="meta-table" {...anim(1.3)}>
            <div className="meta-row">
              <dt>Current post</dt>
              <dd>Assistant Software Engineer</dd>
            </div>
            <div className="meta-row">
              <dt>Base</dt>
              <dd>Dhaka, Bangladesh — 23.8103° N / 90.4125° E</dd>
            </div>
            <div className="meta-row">
              <dt>Focus</dt>
              <dd>Cloud / Security / Flutter</dd>
            </div>
            <div className="meta-row">
              <dt>Status</dt>
              <dd>
                <span className="live">{profile.status}</span>
              </dd>
            </div>
          </motion.dl>

          <motion.div className="hero__cta" {...anim(1.4)}>
            <Magnetic>
              <a className="btn btn--solid" href="#contact">
                <Mail />
                Open a channel
              </a>
            </Magnetic>
            <Magnetic>
              <a
                className="btn btn--ghost"
                href={profile.cvPath}
                download="Abu_Bakar_Siddique_CV.pdf"
              >
                <Download />
                Download CV
              </a>
            </Magnetic>
          </motion.div>
        </div>

        <div className="cover__id">
          <motion.div
            className="cover__photo"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={started || reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.5, delay: started ? 0.3 : 0, ease: EASE }}
          >
            <img src={profile.photoPath} alt="Portrait of Md. Abu Bakar Siddique" />
            <span className="stamp">
              Received
              <br />
              MHA / Dhaka
            </span>
          </motion.div>
          <p className="cover__fileno">File no. ABS/2022/MHA-0417 — opened Sep 2022</p>
          <Terminal started={started} />
        </div>
      </div>
    </section>
  );
}
