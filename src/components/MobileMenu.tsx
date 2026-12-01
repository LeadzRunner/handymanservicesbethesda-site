"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Item = { href: string; label: string };

// Phone menu: hamburger button that turns into an X, closes on link tap,
// Escape, or a tap outside.
export function MobileMenu({ services, areas, links, home }: { services: Item[]; areas: Item[]; links: Item[]; home?: Item }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onDown(e: MouseEvent | TouchEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);
  const linkCls = "block rounded px-2 py-2 hover:bg-surface";

  return (
    <div ref={ref} className="relative lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((o) => !o)}
        className="flex h-11 w-11 items-center justify-center rounded-md border border-slate-300"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 stroke-current" fill="none" strokeWidth={2} strokeLinecap="round">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>
      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="absolute right-0 z-40 mt-2 max-h-[75vh] w-72 overflow-y-auto rounded-md border border-slate-200 bg-white p-3 shadow-lg"
      >
        {home && (
          <Link href={home.href} onClick={close} className={`${linkCls} mb-1 border-b border-slate-200 pb-2 font-semibold`}>
            {home.label}
          </Link>
        )}
        <details open>
          <summary className="cursor-pointer rounded px-2 py-2 font-semibold">Services</summary>
          <ul className="pl-2">
            {services.map((i) => (
              <li key={i.href}>
                <Link href={i.href} onClick={close} className={linkCls}>
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </details>
        <details>
          <summary className="cursor-pointer rounded px-2 py-2 font-semibold">Service Areas</summary>
          <ul className="pl-2">
            {areas.map((i) => (
              <li key={i.href}>
                <Link href={i.href} onClick={close} className={linkCls}>
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </details>
        <ul className="mt-2 border-t border-slate-200 pt-2">
          {links.map((i) => (
            <li key={i.href}>
              <Link href={i.href} onClick={close} className={`${linkCls} font-semibold`}>
                {i.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
