import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, CornerDownLeft, FileDown, Link2 } from "lucide-react";
import { navSections, profile } from "../data/content";

interface Item {
  label: string;
  hint: string;
  run: () => void;
}

/** Console command palette — Ctrl/⌘+K. Quick-nav, CV, contact actions. */
export function Palette() {
  const [open, setOpen] = useState(false);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => {
          if (!o) returnFocusRef.current = document.activeElement as HTMLElement;
          return !o;
        });
      }
      if (e.key === "Escape") setOpen(false);
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("abs:palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("abs:palette", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQ("");
      setIdx(0);
      setCopied(false);
      // focus after the panel mounts
      window.setTimeout(() => inputRef.current?.focus(), 60);
    } else if (returnFocusRef.current) {
      returnFocusRef.current.focus();
      returnFocusRef.current = null;
    }
  }, [open]);

  const go = (id: string) => {
    const link = document.querySelector<HTMLAnchorElement>(`a[href="#${id}"]`);
    if (link) link.click();
    else window.location.hash = id;
  };

  const items = useMemo<Item[]>(
    () => [
      ...navSections.map((s) => ({
        label: `Go to ${s.label.toLowerCase()}`,
        hint: "go",
        run: () => go(s.id),
      })),
      {
        label: "Download CV",
        hint: "PDF",
        run: () => {
          const a = document.createElement("a");
          a.href = profile.cvPath;
          a.download = "Abu_Bakar_Siddique_CV.pdf";
          a.click();
        },
      },
      {
        label: copied ? "Email copied to clipboard" : "Copy email address",
        hint: copied ? "OK" : "MAIL",
        run: () => {
          navigator.clipboard?.writeText(profile.email).catch(() => {});
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1600);
        },
      },
      {
        label: "Open GitHub profile",
        hint: "GH",
        run: () => window.open(profile.github, "_blank", "noopener"),
      },
      {
        label: "Open LinkedIn profile",
        hint: "IN",
        run: () => window.open(profile.linkedin, "_blank", "noopener"),
      },
    ],
    [copied]
  );

  const filtered = items.filter((i) => i.label.toLowerCase().includes(q.toLowerCase()));
  const sel = Math.min(idx, Math.max(0, filtered.length - 1));

  const runItem = (item: Item) => {
    item.run();
    if (!item.label.startsWith("Copy")) setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            className="palette__panel"
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div aria-live="polite" className="palette__inputrow">
              <span className="palette__prompt">&gt;_</span>
              <input
                ref={inputRef}
                className="palette__input"
                placeholder="type a command…"
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setIdx(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setIdx((i) => Math.min(i + 1, filtered.length - 1));
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setIdx((i) => Math.max(i - 1, 0));
                  } else if (e.key === "Enter" && filtered[sel]) {
                    runItem(filtered[sel]);
                  }
                }}
                aria-label="Command input"
              />
              <kbd className="palette__esc">esc</kbd>
            </div>

            <ul className="palette__list">
              {filtered.map((item, i) => (
                <li key={item.label}>
                  <button
                    className={`palette__item${i === sel ? " is-sel" : ""}`}
                    onMouseEnter={() => setIdx(i)}
                    onClick={() => runItem(item)}
                  >
                    <span className="palette__icon">
                      {i === sel ? (
                        <CornerDownLeft size={13} strokeWidth={2} />
                      ) : item.hint === "PDF" ? (
                        <FileDown size={13} strokeWidth={2} />
                      ) : item.hint === "GH" || item.hint === "IN" ? (
                        <Link2 size={13} strokeWidth={2} />
                      ) : item.hint === "OK" ? (
                        <Check size={13} strokeWidth={2} />
                      ) : (
                        <ArrowUpRight size={13} strokeWidth={2} />
                      )}
                    </span>
                    <span className="palette__label">{item.label}</span>
                    <span className="palette__hint">{item.hint}</span>
                  </button>
                </li>
              ))}
              {filtered.length === 0 && (
                <li className="palette__empty">// no matching command</li>
              )}
            </ul>

            <div className="palette__foot">
              <span>
                <kbd>↑↓</kbd> navigate
              </span>
              <span>
                <kbd>⏎</kbd> run
              </span>
              <span className="spacer" />
              <span>abubakarpial.github.io</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
