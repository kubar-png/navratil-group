"use client";

import { useEffect, useState } from "react";
import { Flame } from "./Flame";

const LINKS = [
  { href: "#profil", label: "Profil", num: "01" },
  { href: "/sluzby", label: "Služby", num: "02" },
  { href: "/reference", label: "Reference", num: "03" },
  { href: "/znacky", label: "Značky", num: "04" },
  { href: "/o-nas", label: "O nás", num: "05" },
  { href: "/faq", label: "FAQ", num: "06" },
  { href: "/kontakt", label: "Kontakt", num: "07" },
];

export function MobileDrawer() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-label={open ? "Zavřít menu" : "Otevřít menu"}
        aria-expanded={open}
        aria-controls="mobile-drawer"
        onClick={() => setOpen((v) => !v)}
        className="lg:hidden inline-flex items-center justify-center w-[44px] h-[44px] -ml-[10px] text-paper hover:text-copper transition-colors"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 22 22"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden
        >
          {open ? (
            <>
              <line x1="4" y1="4" x2="18" y2="18" />
              <line x1="4" y1="18" x2="18" y2="4" />
            </>
          ) : (
            <>
              <line x1="3" y1="7" x2="19" y2="7" />
              <line x1="3" y1="15" x2="19" y2="15" />
            </>
          )}
        </svg>
      </button>

      <div
        id="mobile-drawer"
        aria-hidden={!open}
        className={`lg:hidden fixed inset-0 z-[100] transition-opacity duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* backdrop */}
        <button
          type="button"
          aria-label="Zavřít menu"
          onClick={() => setOpen(false)}
          className="absolute inset-0 bg-[rgba(10,10,11,0.85)] backdrop-blur-md"
        />

        {/* panel */}
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Hlavní menu"
          className={`absolute right-0 top-0 bottom-0 w-full max-w-[420px] bg-ink border-l border-[var(--color-line)] flex flex-col transition-transform duration-[400ms] ease-[var(--ease-out-quart)] ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* drawer header */}
          <header className="flex items-center justify-between px-6 py-[18px] border-b border-[var(--color-line)]">
            <span className="font-mono text-[var(--text-mono-sm)] tracking-[0.22em] uppercase text-paper-soft">
              Menu
            </span>
            <button
              type="button"
              aria-label="Zavřít"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center w-[44px] h-[44px] -mr-[10px] text-paper hover:text-copper"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden
              >
                <line x1="4" y1="4" x2="16" y2="16" />
                <line x1="4" y1="16" x2="16" y2="4" />
              </svg>
            </button>
          </header>

          {/* links */}
          <nav className="flex-1 overflow-y-auto px-6 py-8">
            <ul className="flex flex-col gap-2">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline gap-4 py-3 border-b border-[var(--color-line)]"
                  >
                    <span className="font-mono text-[var(--text-mono-sm)] tracking-[0.20em] uppercase text-copper w-[28px]">
                      {l.num}
                    </span>
                    <span
                      className="font-display font-black uppercase tracking-[-0.005em] text-paper transition-colors group-hover:text-copper"
                      style={{ fontSize: "32px", lineHeight: 1 }}
                    >
                      {l.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* footer in drawer */}
          <footer className="border-t border-[var(--color-line)] px-6 py-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Flame size="sm" />
              <div className="flex flex-col">
                <span className="font-display font-black text-paper text-[14px] tracking-[0.04em] uppercase leading-none">
                  Navrátil Group
                </span>
                <span className="font-mono text-[12px] tracking-[0.18em] uppercase text-paper-soft mt-1">
                  Brno · od 1996
                </span>
              </div>
            </div>
            <a
              href="tel:+420543256327"
              className="font-mono text-[var(--text-mono-sm)] tracking-[0.16em] uppercase text-copper border border-copper px-3 py-2"
            >
              +420 543 256 327
            </a>
          </footer>
        </div>
      </div>
    </>
  );
}
