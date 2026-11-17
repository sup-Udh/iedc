"use client";

import { useRef, useState } from "react";
import { PEOPLE, type Person } from "@/lib/aboutContent";
import { Label } from "./primitives";

/**
 * One editorial composition per person. Layers (back → front):
 *   name type · colour disc · blurred/tinted bg copy · portrait crop(s) · rings & labels.
 * Every layer is made from the supplied photograph — no faces are generated or altered.
 * Pointer parallax on desktop; scroll parallax (GSAP, data-parallax) everywhere.
 */
function Composition({ p, index }: { p: Person; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);
  const variant = index % 2 === 0 ? "a" : "b";

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--px", String(((e.clientX - r.left) / r.width - 0.5) * 2));
    el.style.setProperty("--py", String(((e.clientY - r.top) / r.height - 0.5) * 2));
  };
  const leave = () => {
    ref.current?.style.setProperty("--px", "0");
    ref.current?.style.setProperty("--py", "0");
  };

  return (
    <article
      ref={ref}
      className={`comp comp-${variant} ${active ? "active" : ""}`}
      onPointerMove={move}
      onPointerLeave={leave}
      tabIndex={0}
      aria-label={`${p.name} — ${p.role}`}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
      onClick={(e) => { if ((e as unknown as PointerEvent).pointerType !== "mouse") setActive((a) => !a); }}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setActive((a) => !a); } }}
    >
      <div className="stage-c">
        {/* oversized name */}
        <div className="ly ly-name" data-parallax="0.35">
          <div className="ly-in"><span className="big-name">{p.name}</span></div>
        </div>
        {/* colour disc */}
        <div className="ly ly-disc" data-parallax="-0.15"><div className="ly-in"><i /></div></div>
        {/* blurred, tinted copy of the photo = background depth layer */}
        <div className="ly ly-bg" data-parallax="0.12">
          <div className="ly-in" data-clip>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.image} alt="" style={{ objectPosition: p.focus }} />
          </div>
        </div>
        {/* main portrait */}
        <div className="ly ly-main" data-parallax="-0.08">
          <div className="ly-in" data-clip>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.image} alt={p.name} style={{ objectPosition: p.focus }} />
            <span className="tone" />
          </div>
        </div>
        {/* second crop (closer, different shape) */}
        <div className="ly ly-alt" data-parallax="-0.28">
          <div className="ly-in" data-clip>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.image} alt="" style={{ objectPosition: p.focus2, transform: `scale(${p.zoom2})` }} />
            <span className="tone" />
          </div>
        </div>
        {/* graphics */}
        <div className="ly ly-gfx" data-parallax="0.2">
          <div className="ly-in">
            <svg viewBox="0 0 200 200" className="gfx-ring" aria-hidden><circle cx="100" cy="100" r="98" fill="none" stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 6" /></svg>
            <span className="gfx-label">0{index + 1} — FOUNDER</span>
            <span className="gfx-dot" />
          </div>
        </div>
        {/* hover description */}
        <div className="comp-card">
          <Label>{p.role}</Label>
          <p>{p.bio}</p>
        </div>
      </div>

      <div className="comp-meta">
        <Label>0{index + 1} / {PEOPLE.length < 10 ? `0${PEOPLE.length}` : PEOPLE.length}</Label>
        <h3 className="comp-name">{p.name}</h3>
        <Label className="role">{p.role}</Label>
        <p className="bio-mobile">{p.bio}</p>
        <a href={p.social.href} className="soc-link" onClick={(e) => e.stopPropagation()}>{p.social.label} ↗</a>
      </div>
    </article>
  );
}

export default function People() {
  return (
    <div className="people-list">
      {PEOPLE.map((p, i) => (
        <Composition key={p.name} p={p} index={i} />
      ))}
    </div>
  );
}
