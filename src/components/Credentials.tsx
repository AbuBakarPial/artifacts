import { BadgeCheck } from "lucide-react";
import { certifications, education } from "../data/content";
import { Section } from "./Section";
import { Reveal } from "./Reveal";

export function Credentials() {
  return (
    <Section
      id="credentials"
      code="[05] // credentials"
      ghost="Registry"
      title={<>Credential<br />registry</>}
      note="Ten verified certifications from Oracle, CISCO and EC-Council — plus the academic record."
    >
      <Reveal>
        <div className="ledger">
          {certifications.map((c) => (
            <div className="ledger__row" key={c.title}>
              <span className="ledger__issuer">{c.issuer}</span>
              <span className="ledger__title">{c.title}</span>
              <span className={`ledger__cat is-${c.category.toLowerCase()}`}>{c.category}</span>
              <BadgeCheck className="ledger__check" size={16} strokeWidth={1.5} />
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <div className="edu">
          {education.map((e) => (
            <div className="edu__row" key={e.degree}>
              <span className="edu__year">{e.year}</span>
              <span>
                <span className="edu__degree">{e.degree}</span>
                <span className="edu__inst" style={{ display: "block" }}>
                  {e.institution}
                </span>
              </span>
              <span className="edu__gpa">{e.result}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
