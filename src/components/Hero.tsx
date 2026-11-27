import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Download, Mail } from "lucide-react";
import { profile } from "../data/content";
import { Magnetic } from "./Magnetic";
import { Terminal } from "./Terminal";

const ROLE_MS = 2600;
const EASE = [0.22, 1, 0.36, 1] as const;

const stages = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};
const rise = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

/** Hero — name, role, bio and contact actions. The one authored entrance. */
export function Hero({ ready }: { ready: boolean }) {
  const [typed, setTyped] = useState("");
  const reduce = useReducedMotion();
  const roles = profile.roles;

  useEffect(() => {
    if (!ready) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTyped(roles[0]);
      return;
    }

    let i = 0;
    let deleting = false;
    let cur = 0;
    let timer = 0;

    const tick = () => {
      const full = roles[i];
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
          i = (i + 1) % roles.length;
          timer = window.setTimeout(tick, 250);
        } else {
          timer = window.setTimeout(tick, 26);
        }
      }
    };
    timer = window.setTimeout(tick, 500);
    return () => window.clearTimeout(timer);
  }, [ready, roles]);

  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <motion.div className="hero-copy" variants={stages} initial="hidden" animate={ready ? "show" : "hidden"}>
          <motion.h1 className="hero-name" variants={rise} aria-label={profile.name}>
            Md. Abu Bakar <span className="accent">Siddique</span>
          </motion.h1>

          <motion.p className="hero-role" variants={rise}>
            {typed || " "}
            <span className="hero-caret" aria-hidden="true" />
          </motion.p>

          <motion.p className="hero-lede" variants={rise}>
            Software engineer at the Ministry of Home Affairs, Bangladesh — building{" "}
            <b>Flutter apps for citizens</b>, keeping <b>government infrastructure</b>{" "}
            secure, and working across <b>cloud and offensive security</b>.
          </motion.p>

          <motion.dl className="meta-table" variants={rise}>
            <div className="meta-row">
              <dt>Currently</dt>
              <dd>Assistant Software Engineer, Ministry of Home Affairs</dd>
            </div>
            <div className="meta-row">
              <dt>Location</dt>
              <dd>Dhaka, Bangladesh</dd>
            </div>
            <div className="meta-row">
              <dt>Focus</dt>
              <dd>Flutter / Cloud / Security</dd>
            </div>
            <div className="meta-row">
              <dt>Status</dt>
              <dd>
                <span className="live">{profile.status}</span>
              </dd>
            </div>
          </motion.dl>

          <motion.div className="hero-cta" variants={rise}>
            <Magnetic>
              <a className="btn btn--solid" href="#contact">
                <Mail />
                Email me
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
        </motion.div>

        <motion.div
          className="hero-photo"
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={
            ready || reduce
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 14 }
          }
          transition={{ duration: 0.55, delay: ready ? 0.25 : 0, ease: EASE }}
        >
          <img src={profile.photoPath} alt="Portrait of Md. Abu Bakar Siddique" />
        </motion.div>
        <Terminal />
      </div>
    </section>
  );
}
