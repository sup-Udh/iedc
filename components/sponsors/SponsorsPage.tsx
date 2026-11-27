"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { PARTNERS, SPONSORS } from "@/lib/aboutContent";
import { useCountTo, useInView } from "@/lib/hooks";

const INNER = SPONSORS.slice(0, 5);
const OUTER = SPONSORS.slice(5);
const YEARS = Array.from(new Set(PARTNERS.map((p) => p.year))).sort().reverse();
const GIANT = SPONSORS.map((s) => s.name.toUpperCase());
const pad = (n: number) => String(n).padStart(2, "0");

/** adds `.spx-on` while the element is on screen so CSS animations only run when seen */
function useLive<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle("spx-on", e.isIntersecting), { rootMargin: "80px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

function Stat({ to, label }: { to: number; label: string }) {
  const [ref, seen] = useInView<HTMLDivElement>(0.4);
  const v = useCountTo(to, seen, 1600);
  return (
    <div ref={ref} className="spx-stat">
      <b>{v}</b>
      <span>{label}</span>
    </div>
  );
}

function Orbit({ items, d, t, rev = false }: { items: typeof SPONSORS; d: string; t: number; rev?: boolean }) {
  return (
    <ul className={`spx-orb ${rev ? "rev" : ""}`} style={{ "--d": d, "--t": `${t}s` } as React.CSSProperties} aria-hidden>
      {items.map((s, i) => (
        <li key={s.name} style={{ "--a": `${(360 / items.length) * i}deg` } as React.CSSProperties}>
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.logo} alt="" loading="lazy" draggable={false} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function Dialog({ index, onClose, onStep }: { index: number; onClose: () => void; onStep: (d: number) => void }) {
  const s = SPONSORS[index];
  const closeBtn = useRef<HTMLButtonElement>(null);
  const touch = useRef(0);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    const html = document.documentElement;
    const oh = html.style.overflow;
    html.style.overflow = "hidden";
    closeBtn.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") onStep(1);
      else if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", key);
    return () => {
      html.style.overflow = oh;
      window.removeEventListener("keydown", key);
      prev?.focus?.();
    };
  }, [onClose, onStep]);

  return createPortal(
    <div
      className="spx-dlg"
      role="dialog"
      aria-modal="true"
      aria-label={s.name}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 60) onStep(dx < 0 ? 1 : -1);
      }}
    >
      <div className="spx-dlg-scrim" onClick={onClose} />
      <div className="spx-dlg-card" key={s.name}>
        <i className="spx-dlg-glow" aria-hidden />
        <button ref={closeBtn} className="spx-dlg-x" onClick={onClose} aria-label="Close">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        </button>
        <p className="spx-dlg-kind"><b>{pad(index + 1)}</b> / {pad(SPONSORS.length)} · Sponsor</p>
        <div className="spx-dlg-logo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={s.logo} alt={s.name} draggable={false} />
        </div>
        <h2>{s.name}</h2>
        <p className="spx-dlg-sub">Proud to back E-SUMMIT &apos;26 · Bengaluru · 01–03 Dec 2026</p>
        <div className="spx-dlg-nav">
          <button onClick={() => onStep(-1)} aria-label="Previous sponsor">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden><path d="M20 12H5M11 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <span>PREV</span>
          </button>
          <button onClick={() => onStep(1)} aria-label="Next sponsor">
            <span>NEXT</span>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default function SponsorsPage() {
  const heroRef = useLive<HTMLElement>();
  const wallRef = useLive<HTMLElement>();
  const railRef = useLive<HTMLDivElement>();
  const rootRef = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(0);
  const hold = useRef(false);
  const onScreen = useRef(false);
  const [open, setOpen] = useState<number | null>(null);
  const [year, setYear] = useState<string>("ALL");
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // scroll reveals
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }
    );
    root.querySelectorAll("[data-rv]").forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  // spotlight sweeps across the tiles (the only "hover" touch screens get)
  useEffect(() => {
    const el = wallRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { onScreen.current = e.isIntersecting; });
    io.observe(el);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => io.disconnect();
    const t = window.setInterval(() => {
      if (onScreen.current && !hold.current && open === null) setLit((s) => (s + 1) % SPONSORS.length);
    }, 1600);
    return () => { io.disconnect(); window.clearInterval(t); };
  }, [open, wallRef]);

  const step = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + SPONSORS.length) % SPONSORS.length)), []);
  const close = useCallback(() => setOpen(null), []);

  // mouse tilt + glare (touch keeps the spotlight sweep and a press animation)
  const move = (e: React.PointerEvent<HTMLButtonElement>, i: number) => {
    if (e.pointerType === "touch") return;
    hold.current = true;
    setLit(i);
    const c = e.currentTarget;
    const r = c.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    c.style.setProperty("--rx", `${((0.5 - y) * 14).toFixed(2)}deg`);
    c.style.setProperty("--ry", `${((x - 0.5) * 18).toFixed(2)}deg`);
    c.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    c.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
  };
  const leave = (e: React.PointerEvent<HTMLButtonElement>) => {
    hold.current = false;
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };

  const partners = year === "ALL" ? PARTNERS : PARTNERS.filter((p) => p.year === year);

  return (
    <div ref={rootRef} className="spx">
      <Navbar active="sponsors" fixed />

      {/* ───────── hero: logos orbiting the headline ───────── */}
      <section ref={heroRef} className="spx-hero">
        <div className="spx-sky" aria-hidden>
          <Orbit items={OUTER} d="min(150vw, 980px)" t={90} />
          <Orbit items={INNER} d="min(96vw, 600px)" t={60} rev />
          <i className="spx-glow" />
        </div>
        <div className="spx-hero-in">
          <p className="meta spx-up" style={{ "--d": 0 } as React.CSSProperties}>04 // PARTNERS &amp; SPONSORS</p>
          <h1 aria-label="Backed by believers.">
            {["Backed by", "believers."].map((ln, li) => (
              <span key={ln} className="spx-line" aria-hidden>
                {ln.split(" ").map((w, i) => (
                  <span className="mask" key={w + i}>
                    <span className="word" style={{ animationDelay: `${0.15 + (li * 2 + i) * 0.12}s` }}>{w}</span>
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <p className="spx-lede spx-up" style={{ "--d": 3 } as React.CSSProperties}>
            The brands that put their name behind our stage, and the ventures that joined us on it.
          </p>
          <div className="spx-stats spx-up" style={{ "--d": 4 } as React.CSSProperties}>
            <Stat to={SPONSORS.length} label="Sponsors" />
            <Stat to={PARTNERS.length} label="Partners" />
            <Stat to={4} label="Summits" />
          </div>
          <a href="#wall" className="spx-cue spx-up" style={{ "--d": 5 } as React.CSSProperties}>
            MEET THEM <span aria-hidden>↓</span>
          </a>
        </div>
      </section>

      {/* ───────── sponsor wall ───────── */}
      <section ref={wallRef} className="spx-wall-sec" id="wall" aria-labelledby="wall-h">
        <header className="spx-head" data-rv>
          <p className="meta">THE SPONSORS</p>
          <h2 id="wall-h">Tap a logo. <em>Meet the name.</em></h2>
        </header>
        <ul className="spx-wall" data-rv>
          {SPONSORS.map((s, i) => (
            <li key={s.name} style={{ "--i": i } as React.CSSProperties}>
              <button
                type="button"
                className={`spx-tile ${lit === i ? "on" : ""}`}
                onPointerMove={(e) => move(e, i)}
                onPointerLeave={leave}
                onFocus={() => setLit(i)}
                onClick={() => { setLit(i); setOpen(i); }}
                aria-label={`${s.name} — open details`}
              >
                <span className="spx-glare" aria-hidden />
                <span className="spx-num" aria-hidden>{pad(i + 1)}</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.logo} alt={s.name} loading="lazy" draggable={false} />
              </button>
              <span className="spx-name">{s.name}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ───────── sliding names ───────── */}
      <div ref={railRef} className="spx-giant" aria-hidden>
        <div className="spx-giant-track">
          {[0, 1].map((k) => (
            <span key={k}>
              {[...GIANT, ...GIANT].map((n, i) => (<em key={`${k}-${i}`}>{n}<u>✦</u></em>))}
            </span>
          ))}
        </div>
      </div>

      {/* ───────── partners ───────── */}
      <section className="spx-part" id="partners" aria-labelledby="part-h">
        <header className="spx-head" data-rv>
          <p className="meta">SPEAKERS, HOSTS &amp; PAST PARTNERS</p>
          <h2 id="part-h">Who shared <em>the stage.</em></h2>
        </header>
        <div className="spx-filter" role="group" aria-label="Filter partners by year" data-rv>
          {["ALL", ...YEARS].map((y) => (
            <button key={y} className={y === year ? "on" : ""} aria-pressed={y === year} onClick={() => setYear(y)}>
              {y === "ALL" ? "ALL" : `SUMMIT ${y}`}
              <b>{y === "ALL" ? PARTNERS.length : PARTNERS.filter((p) => p.year === y).length}</b>
            </button>
          ))}
        </div>
        <ul className="spx-pgrid" key={year} aria-live="polite">
          {partners.map((p, i) => (
            <li key={`${p.name}-${p.year}`} className="spx-pcard" style={{ "--i": i } as React.CSSProperties}>
              <i>{p.year}</i>
              <b>{p.name}</b>
              <span>{p.role}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ───────── call to action ───────── */}
      <section className="spx-cta" data-rv>
        <div className="spx-cta-in">
          <p className="meta">NEXT STAGE</p>
          <h2>Want your name <em>on it?</em></h2>
          <p>Reach out to the IEDC team and back three days of pitches, simulations and speakers.</p>
          <div className="spx-cta-btns">
            <Link href="/#timetable" className="btn primary">SEE THE SUMMIT →</Link>
            <Link href="/about" className="btn secondary">OUR STORY</Link>
          </div>
        </div>
      </section>

      {mounted && open !== null && <Dialog index={open} onClose={close} onStep={step} />}
    </div>
  );
}
