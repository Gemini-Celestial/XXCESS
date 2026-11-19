import { useEffect, useId, useRef, useState } from "react";

type DropdownProps = {
  name: string;
  options: readonly string[];
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  invalid?: boolean;
};

/** A dropdown styled to match the site (the browser's own list can't be styled). Submits its value under `name`. */
export default function Dropdown({ name, options, placeholder, value, onChange, invalid }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  const choose = (option: string) => {
    onChange(option);
    setOpen(false);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") return setOpen(false);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        setActive(Math.max(0, options.indexOf(value)));
        return setOpen(true);
      }
      setActive((a) => (a + (e.key === "ArrowDown" ? 1 : -1) + options.length) % options.length);
    }
    if ((e.key === "Enter" || e.key === " ") && open) {
      e.preventDefault();
      choose(options[active]);
    }
  };

  return (
    <div className={`pick ${open ? "open" : ""} ${invalid ? "invalid" : ""}`} ref={root} onKeyDown={onKey}>
      <input type="hidden" name={name} value={value} />
      <button
        type="button"
        className={`pick-trigger ${value ? "" : "placeholder"}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => {
          setActive(Math.max(0, options.indexOf(value)));
          setOpen(!open);
        }}
      >
        <span>{value || placeholder}</span>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      {open && (
        <ul className="pick-list" id={id} role="listbox">
          {options.map((option, i) => (
            <li
              key={option}
              role="option"
              aria-selected={option === value}
              className={`${option === value ? "selected" : ""} ${i === active ? "active" : ""}`}
              onPointerEnter={() => setActive(i)}
              onClick={() => choose(option)}
            >
              {option}
              {option === value && (
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m5 12 5 5 9-10" />
                </svg>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
