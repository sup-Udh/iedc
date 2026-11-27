"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { PARTNERS, SPONSORS } from "@/lib/aboutContent";
import { Label, Words } from "./primitives";

function Marquee({ items, reverse = false, dur = 46 }: { items: { name: string; role: string; year: string }[]; reverse?: boolean; dur?: number }) {
  const base = [...items, ...items]; // long enough to fill ultra-wide screens
  const list = (hidden: boolean) =>
    base.map((p, n) => (
      <li key={`${p.name}-${n}-${hidden}`} className="sp-pill" aria-hidden={hidden || n >= items.length || undefined}>
        <b>{p.name}</b>
        <span>{p.role}</span>
        <i>{p.year}</i>
      </li>
    ));
  return (
    <div className="sp-marq" style={{ "--dur": `${dur}s` } as React.CSSProperties}>
      <ul className={`sp-track ${reverse ? "rev" : ""}`} aria-label={reverse ? undefined : "Speaker and partner organisations"}>
        {list(false)}
        {list(true)}
      </ul>
    </div>
  );
}

export default function Sponsors() {
  const root = useRef<HTMLElement>(null);
  const [spot, setSpot] = useState(0); // the tile currently "lit"
  const hold = useRef(false); // pointer is on a tile: pause the auto spotlight
  const live = useRef(false);

  // run animations only while the section is on screen; drop tiles in the first time
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        live.current = e.isIntersecting;
        el.classList.toggle("sp-live", e.isIntersecting);
        if (e.isIntersecting) el.classList.add("sp-in");
      },
      { rootMargin: "120px 0px", threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // spotlight sweeps through the tiles (works on touch, where there is no hover)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => {
      if (live.current && !hold.current) setSpot((s) => (s + 1) % SPONSORS.length);
    }, 1500);
    return () => window.clearInterval(t);
  }, []);

  // rows slide in opposite directions as you scroll past
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let raf = 0;
    const tick = () => {
      raf = 0;
      if (!live.current) return;
      const r = el.getBoundingClientRect();
      const p = (window.innerHeight / 2 - (r.top + r.height / 2)) / (window.innerHeight / 2 + r.height / 2);
      el.style.setProperty("--sp", Math.max(-1, Math.min(1, p)).toFixed(3));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    on();
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);

  // pointer tilt (mouse / pen only; touch devices keep the idle float + spotlight)
  const onMove = (e: React.PointerEvent<HTMLElement>, i: number) => {
    if (e.pointerType === "touch") return;
    hold.current = true;
    setSpot(i);
    const c = e.currentTarget;
    const r = c.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    c.style.setProperty("--rx", `${((0.5 - y) * 16).toFixed(2)}deg`);
    c.style.setProperty("--ry", `${((x - 0.5) * 20).toFixed(2)}deg`);
    c.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    c.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
  };
  const onLeave = (e: React.PointerEvent<HTMLElement>) => {
    hold.current = false;
    const c = e.currentTarget;
    c.style.setProperty("--rx", "0deg");
    c.style.setProperty("--ry", "0deg");
  };

  const big = SPONSORS.map((s) => s.name.toUpperCase());

  return (
    <section ref={root} className="sponsors" id="sponsors" data-theme="dark">
      {/* drifting atmosphere */}
      <div className="sp-sky" aria-hidden>
        <i className="sp-orb o1" /><i className="sp-orb o2" /><i className="sp-orb o3" />
        {Array.from({ length: 9 }, (_, i) => (
          <b key={i} className="sp-dia" style={{ "--i": i } as React.CSSProperties} />
        ))}
      </div>

      <div className="sp-head">
        <Label>Our sponsors &amp; partners</Label>
        <Words text={"Backed by\nbelievers."} as="h2" className="sp-title" />
        <p className="sp-sub" data-fade>
          The brands that put their name behind our stage, and the ventures that joined us on it.
        </p>
      </div>

      {/* sponsors: logo tiles with orbiting rings, a travelling spotlight and a scroll-slide */}
      <div className="sp-stage">
        <div className="sp-rings" aria-hidden>
          <i className="r1"><u /></i><i className="r2"><u /></i><i className="r3"><u /></i>
        </div>
        <ul className="sp-logos">
          {SPONSORS.map((s, i) => (
            <li key={s.name} className="sp-lslot" data-row={i % 2} style={{ "--i": i } as React.CSSProperties}>
              <div className="sp-float">
                <div
                  className={`sp-logo ${spot === i ? "on" : ""}`}
                  onPointerMove={(e) => onMove(e, i)}
                  onPointerLeave={onLeave}
                  onClick={() => setSpot(i)}
                  tabIndex={0}
                  onFocus={() => setSpot(i)}
                  aria-label={s.name}
                >
                  <span className="sp-glare" aria-hidden />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.logo} alt={s.name} loading="lazy" draggable={false} />
                </div>
              </div>
              <span className="sp-shadow" aria-hidden />
            </li>
          ))}
        </ul>
        <p className="sp-cap lbl" aria-live="polite">{SPONSORS[spot].name}</p>
      </div>

      {/* sliding rails */}
      <div className="sp-rails">
        <div className="sp-giant" aria-hidden>
          <div className="sp-giant-track">
            {[0, 1].map((k) => (
              <span key={k}>{big.map((n) => (<em key={n + k}>{n}<u>✦</u></em>))}{big.map((n) => (<em key={n + k + "x"}>{n}<u>✦</u></em>))}</span>
            ))}
          </div>
        </div>
        <Marquee items={PARTNERS.slice(0, Math.ceil(PARTNERS.length / 2))} dur={44} />
        <Marquee items={PARTNERS.slice(Math.ceil(PARTNERS.length / 2))} reverse dur={52} />
      </div>

      <p className="sp-foot lbl">Want your name on the next stage? Reach out to the IEDC team.</p>
      <p className="sp-foot lbl" style={{ paddingTop: 18 }}>
        <Link href="/sponsors" className="ulink" style={{ marginInline: "auto" }}>See every sponsor &amp; partner →</Link>
      </p>
    </section>
  );
}
