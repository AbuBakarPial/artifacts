import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  title: string;
  note?: string;
  children: ReactNode;
  ghost?: string;
}

/** Section band: hairline rule, title, optional note. */
export function Section({ id, title, note, children, ghost }: SectionProps) {
  return (
    <section className="section" id={id}>
      {ghost && (
        <div className="ghost" aria-hidden="true">
          {ghost}
        </div>
      )}
      <div className="wrap sechead">
        <h2 className="sechead__name">{title}</h2>
        {note && <p className="sechead__note">{note}</p>}
      </div>
      <div className="wrap section__content">{children}</div>
    </section>
  );
}
