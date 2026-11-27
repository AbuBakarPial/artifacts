import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import { profile } from "../data/content";
import { Reveal } from "./Reveal";
export function Contact() {

  return (
    <section className="section contact" id="contact">
      <div className="wrap sechead">
        <h2 className="sechead__name">Contact</h2>
        <p className="sechead__note">Open to full-time roles, freelance builds and security reviews</p>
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

      <footer className="footer" style={{ marginTop: "clamp(40px, 5vw, 64px)" }}>
        <div className="wrap footer__inner">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span className="spacer" />
          <span>
            Built in Dhaka, Bangladesh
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
