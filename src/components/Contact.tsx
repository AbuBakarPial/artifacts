import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import { profile } from "../data/content";
import { Reveal } from "./Reveal";
import { useDhakaClock } from "../hooks/useDhakaClock";
import { useVelocitySkew } from "../hooks/useVelocitySkew";
import { motion } from "framer-motion";

export function Contact() {
  const clock = useDhakaClock();
  const skew = useVelocitySkew(3);

  return (
    <section className="section contact" id="contact">
      <div className="ghost" aria-hidden="true">
        Contact
      </div>
      <div className="sechead">
        <div className="wrap sechead__inner">
          <span className="sechead__code">[06] / contact</span>
          <h2 className="sechead__name">Open a channel</h2>
          <p className="sechead__note">
            For collaborations, security reviews or citizen-scale builds
          </p>
        </div>
      </div>
      <div className="wrap section__content">
        <Reveal delay={0.1}>
          <a className="contact__mail" href={`mailto:${profile.email}`}>
            {profile.email}
            <ArrowUpRight />
          </a>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="contact__rows">
            <a className="crow" href={`mailto:${profile.email}`}>
              <div className="crow__k">Email</div>
              <div className="crow__v">{profile.email}</div>
            </a>
            <a className="crow" href={profile.phoneHref}>
              <div className="crow__k">Phone</div>
              <div className="crow__v">{profile.phone}</div>
            </a>
            <div className="crow">
              <div className="crow__k">Base</div>
              <div className="crow__v">
                {profile.location} — {profile.coordinates}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div style={{ display: "flex", gap: 12, marginTop: 28 }}>
            <a
              className="btn btn--ghost"
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin />
              LinkedIn
            </a>
            <a
              className="btn btn--ghost"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github />
              GitHub
            </a>
          </div>
        </Reveal>
      </div>

      <div className="footer-marquee" aria-hidden="true">
        <motion.div style={{ skewX: skew }} className="ticker__skew">
          <div className="footer-marquee__track">
            {Array.from({ length: 4 }, (_, i) => (
              <span className="footer-marquee__item" key={i}>
                Open a channel <i>/</i> Download CV <i>/</i> Say hello <i>/</i>
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      <footer className="footer" style={{ marginTop: "clamp(40px, 5vw, 64px)" }}>
        <div className="wrap footer__inner">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span className="spacer" />
          <span>
            Designed &amp; operated from Dhaka — local time{" "}
            <b style={{ color: "var(--ink)" }}>{clock}</b>
          </span>
          <span className="spacer" />
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            github/{profile.handle}
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            in/abu-bakar-pial
          </a>
        </div>
      </footer>
    </section>
  );
}
