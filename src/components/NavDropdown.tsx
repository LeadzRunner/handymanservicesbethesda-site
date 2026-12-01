"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

type Item = { href: string; label: string };

// Accessible disclosure dropdown: button toggles, Escape closes and returns
// focus, clicking outside or moving focus away closes. Opens on hover too.
export function NavDropdown({ label, href, items }: { label: string; href: string; items: Item[] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    function onDown(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <li
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((o) => !o)}
        className="flex min-h-11 items-center gap-1 font-medium hover:text-brand-500"
      >
        {label}
        <svg aria-hidden="true" viewBox="0 0 20 20" className={`h-4 w-4 fill-current transition-transform ${open ? "rotate-180" : ""}`}>
          <path d="M5.3 7.3a1 1 0 0 1 1.4 0L10 10.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4z" />
        </svg>
      </button>
      <div id={menuId} hidden={!open} className="absolute left-0 top-full z-40 pt-2">
        <ul className="w-64 rounded-md border border-slate-200 bg-white p-2 shadow-lg">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded px-3 py-2 hover:bg-surface hover:text-brand-500"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="mt-1 border-t border-slate-200 pt-1">
            <Link
              href={href}
              onClick={() => setOpen(false)}
              className="block rounded px-3 py-2 font-semibold text-brand-500 hover:bg-surface"
            >
              All {label.toLowerCase()}
            </Link>
          </li>
        </ul>
      </div>
    </li>
  );
}
