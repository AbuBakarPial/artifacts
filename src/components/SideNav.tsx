import { navSections } from "../data/content";
import { useActiveSection } from "../hooks/useActiveSection";

/** Fixed bottom-right section nav — the current entry flips red. */
export function SideNav() {
  const active = useActiveSection();

  return (
    <nav className="sidenav" aria-label="Section shortcuts">
      {navSections.map((s) => (
        <a
          key={s.id}
          href={`#${s.id}`}
          className={`sidenav__link${active === s.id ? " is-active" : ""}`}
        >
          {s.label}
        </a>
      ))}
    </nav>
  );
}
