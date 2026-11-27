"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Logo from "./Logo";
import JoinLink from "./JoinLink";

type Page = "home" | "about" | "sponsors";

const LINKS: { id: Page | "events"; label: string; href: string }[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "events", label: "Events", href: "/#after-lunch" },
  { id: "sponsors", label: "Sponsors", href: "/sponsors" },
  { id: "about", label: "About", href: "/about" },
];

export default function Navbar({
  active,
  fixed = false,
  children,
}: {
  active: Page;
  fixed?: boolean;
  children?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  // esc closes the phone menu; it also closes if the screen grows to desktop width
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 861px)");
    const grow = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", esc);
    mq.addEventListener("change", grow);
    return () => {
      window.removeEventListener("keydown", esc);
      mq.removeEventListener("change", grow);
    };
  }, [open]);

  return (
    <header className={`nav ${fixed ? "nav-fixed" : ""}`}>
      <Logo />
      <nav className="nav-links" aria-label="Primary">
        {LINKS.filter((l) => l.id !== "events").map((l) => (
          <Link key={l.id} href={l.href} className={active === l.id ? "on" : ""}>{l.label}</Link>
        ))}
      </nav>
      <div className="nav-right">
        <JoinLink className="nav-m-join">JOIN</JoinLink>
        <button
          type="button"
          className={`nav-menu-btn ${open ? "open" : ""}`}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span>MENU</span>
          <i aria-hidden />
        </button>
        {children}
      </div>

      {open && <button type="button" className="nav-menu-scrim" aria-label="Close menu" onClick={() => setOpen(false)} />}
      <nav id="site-menu" className={`nav-menu ${open ? "open" : ""}`} aria-label="Site" aria-hidden={!open}>
        {LINKS.map((l, i) => {
          const inner = (
            <>
              <span>{String(i + 1).padStart(2, "0")}</span>
              {l.label}
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </>
          );
          const common = { tabIndex: open ? 0 : -1, style: { "--i": i } as React.CSSProperties };
          return l.id === "events" ? (
            <JoinLink key={l.id} onNavigate={() => setOpen(false)} {...common}>{inner}</JoinLink>
          ) : (
            <Link key={l.id} href={l.href} className={active === l.id ? "on" : ""} onClick={() => setOpen(false)} {...common}>{inner}</Link>
          );
        })}
      </nav>
    </header>
  );
}
