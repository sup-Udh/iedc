"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  CONTACT, MENU, MISSION, ORG, PEOPLE, PHILOSOPHY, SOCIALS, STORY, TIMELINE, VALUES, VISION,
} from "@/lib/aboutContent";
import { Label, Stamp, Words } from "./primitives";
import People from "./People";
import Ecosystem from "./Ecosystem";

const STAMP_TEXT = "ENTREPRENEURSHIP • INNOVATION • COLLABORATION • E-SUMMIT '26 • ";

export default function About() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const [value, setValue] = useState<number | null>(null);

  // ───────────── scroll motion (GSAP) ─────────────
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current!;
    const q = gsap.utils.selector(el);
    const mm = gsap.matchMedia();

    mm.add(
      { motion: "(prefers-reduced-motion: no-preference)", wide: "(min-width: 900px)" },
      (ctx) => {
        const { wide } = ctx.conditions as { wide: boolean };
        const pf = wide ? 1 : 0.4; // lighter parallax on small screens

        // masked word reveals
        q("[data-words]:not(.stmt-t)").forEach((h) => {
          gsap.from(h.querySelectorAll(".wi"), {
            yPercent: 115, duration: 1.1, ease: "power4.out", stagger: 0.055,
            scrollTrigger: { trigger: h, start: "top 88%", once: true },
          });
        });
        // fades (optionally staggered children)
        q("[data-fade]").forEach((n) => {
          gsap.from(n, {
            y: 34, opacity: 0, duration: 1, ease: "power3.out",
            delay: Number((n as HTMLElement).dataset.delay || 0),
            scrollTrigger: { trigger: n, start: "top 90%", once: true },
          });
        });
        // dividers that draw
        q("[data-line]").forEach((n) => {
          gsap.from(n, { scaleX: 0, transformOrigin: "left center", duration: 1.4, ease: "power3.inOut", scrollTrigger: { trigger: n, start: "top 92%", once: true } });
        });
        // clipping-mask image reveals
        q("[data-clip]").forEach((n) => {
          const img = n.querySelector("img");
          const tl = gsap.timeline({ scrollTrigger: { trigger: n, start: "top 85%", once: true } });
          tl.from(n, { clipPath: "inset(100% 0% 0% 0%)", duration: 1.5, ease: "power4.inOut" });
          if (img) tl.from(img, { scale: "+=0.3", duration: 1.8, ease: "power3.out" }, 0);
        });
        // scroll-linked parallax
        q("[data-parallax]").forEach((n) => {
          const v = Number((n as HTMLElement).dataset.parallax) * 110 * pf;
          gsap.fromTo(n, { y: -v }, { y: v, ease: "none", scrollTrigger: { trigger: n, start: "top bottom", end: "bottom top", scrub: true } });
        });
        // horizontal drift on big type
        q("[data-drift]").forEach((n) => {
          const v = Number((n as HTMLElement).dataset.drift) * pf;
          gsap.fromTo(n, { xPercent: -v }, { xPercent: v, ease: "none", scrollTrigger: { trigger: n, start: "top bottom", end: "bottom top", scrub: true } });
        });

        // page progress
        gsap.to(q(".progress i"), { scaleX: 1, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.3 } });

        // timeline: line draws per band, years drift
        q(".tl-band").forEach((b) => {
          const line = b.querySelector(".tl-line i");
          if (line) gsap.fromTo(line, { scaleY: 0 }, { scaleY: 1, transformOrigin: "top", ease: "none", scrollTrigger: { trigger: b, start: "top 70%", end: "bottom 70%", scrub: true } });
          const node = b.querySelector(".tl-node");
          if (node) gsap.from(node, { scale: 0, duration: 0.6, ease: "back.out(2)", scrollTrigger: { trigger: b, start: "top 62%", once: true } });
        });

        // philosophy: pinned, statements swap
        const phil = q(".phil")[0] as HTMLElement | undefined;
        if (phil) {
          phil.classList.add("is-pinned");
          const stmts = q(".stmt");
          const tl = gsap.timeline({
            scrollTrigger: { trigger: phil, start: "top top", end: () => `+=${stmts.length * 90}%`, pin: true, scrub: 0.6, anticipatePin: 1 },
          });
          const glow = phil.querySelector(".phil-glow");
          stmts.forEach((s, i) => {
            const words = s.querySelectorAll(".wi");
            const note = s.querySelector(".stmt-note");
            tl.fromTo(s, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, i * 3);
            tl.fromTo(words, { yPercent: 115 }, { yPercent: 0, stagger: 0.12, duration: 0.8, ease: "power4.out" }, i * 3);
            tl.fromTo(note, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.6 }, i * 3 + 0.6);
            if (glow) tl.to(glow, { xPercent: (i - 1) * 55, yPercent: i % 2 ? -25 : 20, scale: 1 + i * 0.25, duration: 2.2, ease: "none" }, i * 3);
            if (i < stmts.length - 1) {
              tl.to(words, { yPercent: -115, stagger: 0.08, duration: 0.6, ease: "power3.in" }, i * 3 + 2.2);
              tl.to(note, { autoAlpha: 0, duration: 0.4 }, i * 3 + 2.2);
              tl.to(s, { autoAlpha: 0, duration: 0.01 }, i * 3 + 2.95);
            }
          });
          tl.to({}, { duration: 2 }); // hold the last statement
        }
        return () => phil?.classList.remove("is-pinned");
      }
    );
    // recalc after fonts / images settle
    const r = () => ScrollTrigger.refresh();
    window.addEventListener("load", r);
    document.fonts?.ready.then(r);
    return () => { window.removeEventListener("load", r); mm.revert(); };
  }, []);

  // top bar colour follows whichever themed section is under it
  useEffect(() => {
    const bar = root.current?.querySelector<HTMLElement>(".topbar");
    if (!bar) return;
    let raf = 0;
    const check = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const secs = Array.from(root.current!.querySelectorAll<HTMLElement>("[data-theme]"));
        const hit = secs.filter((n) => { const r = n.getBoundingClientRect(); return r.top <= 36 && r.bottom > 36; }).pop();
        bar.classList.toggle("on-dark", hit?.dataset.theme === "dark");
      });
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => { window.removeEventListener("scroll", check); window.removeEventListener("resize", check); cancelAnimationFrame(raf); };
  }, []);

  // fit the opening headline to the viewport width, whatever font actually rendered
  useLayoutEffect(() => {
    const t = root.current?.querySelector<HTMLElement>(".open-title");
    if (!t) return;
    const fit = () => {
      const host = t.parentElement as HTMLElement;
      const avail = host.clientWidth - parseFloat(getComputedStyle(host).paddingInline) * 2;
      t.style.fontSize = "100px";
      const stacked = getComputedStyle(t).flexDirection === "column";
      const rows = Array.from(t.querySelectorAll<HTMLElement>(".ot-row"));
      const w = stacked ? Math.max(...rows.map((r) => r.getBoundingClientRect().width)) : rows.reduce((a, r) => a + r.getBoundingClientRect().width, 0) + 100 * 0.18;
      t.style.fontSize = `${Math.min(100 * (avail / w) * 0.985, 420)}px`;
    };
    fit();
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(fit);
    ro.observe(t.parentElement as HTMLElement);
    return () => ro.disconnect();
  }, []);

  // ───────────── mission/vision pointer interplay ─────────────
  const mvRef = useRef<HTMLElement>(null);
  const mvMove = (e: React.PointerEvent) => {
    const r = mvRef.current!.getBoundingClientRect();
    mvRef.current!.style.setProperty("--t", String(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width))));
  };

  // menu: esc to close, lock scroll
  useEffect(() => {
    if (!menu) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", esc); document.body.style.overflow = ""; };
  }, [menu]);

  return (
    <div ref={root} className="about">
      <div className="grain" aria-hidden />
      <div className="progress" aria-hidden><i /></div>

      {/* ── minimal top bar ── */}
      <header className="topbar">
        <Link href="/" className="tb-mark" aria-label="E-SUMMIT '26 home">
          <svg viewBox="0 0 44 44" aria-hidden><path d="M22 6 L38 22 L22 38 L6 22 Z" fill="currentColor" /><text x="22" y="28" textAnchor="middle" fontSize="16" fontWeight="700" style={{ fontFamily: "var(--serif)", fill: "var(--tb-bg)" }}>E</text></svg>
        </Link>
        <span className="tb-est lbl">EST. {ORG.est}</span>
        <button className="tb-menu lbl" onClick={() => setMenu(true)} aria-haspopup="dialog" aria-expanded={menu}>
          MENU <i /><i />
        </button>
      </header>

      {menu && (
        <div className="menu" role="dialog" aria-modal="true" aria-label="Menu">
          <button className="menu-x lbl" onClick={() => setMenu(false)}>CLOSE ✕</button>
          <ul>
            {MENU.map((m, i) => (
              <li key={m.label} style={{ "--i": i } as React.CSSProperties}>
                {m.href.startsWith("/") ? (
                  <Link href={m.href} onClick={() => setMenu(false)}>{m.label}</Link>
                ) : (
                  <a href={m.href} onClick={() => setMenu(false)}>{m.label}</a>
                )}
              </li>
            ))}
          </ul>
          <p className="lbl menu-foot">{ORG.cell} · {ORG.college}</p>
        </div>
      )}

      {/* ══════════ 01 OPENING ══════════ */}
      <section className="open" data-theme="light">
        <div className="open-meta">
          <span className="lbl o-a">{ORG.cell}</span>
          <span className="lbl o-b">{ORG.city}, India</span>
        </div>
        <h1 className="open-title" aria-label="About us">
          <span className="ot-row" aria-hidden>
            {"ABOUT".split("").map((c, i) => (<span className="ch" key={i}><span style={{ animationDelay: `${0.75 + i * 0.07}s` }}>{c}</span></span>))}
          </span>
          <span className="ot-row" aria-hidden>
            {"US".split("").map((c, i) => (<span className="ch" key={i}><span style={{ animationDelay: `${1.1 + i * 0.07}s` }}>{c}</span></span>))}
          </span>
        </h1>
        <Stamp size={220} text={STAMP_TEXT} className="open-stamp" />
        <div className="open-foot">
          <i className="open-rule" />
          <div className="open-foot-row">
            <span className="lbl">{ORG.college}</span>
            <span className="lbl hide-sm">Scroll ↓</span>
            <span className="lbl">{ORG.short}</span>
          </div>
        </div>
      </section>

      {/* ══════════ 02 STORY ══════════ */}
      <section className="story" id="story" data-theme="light">
        <aside className="story-side">
          <div className="meta-block" data-fade><Label>Our story</Label><p>{ORG.cell}<br />{ORG.college}</p></div>
          <div className="meta-block" data-fade><Label>Our purpose</Label><p>{STORY.purpose}</p></div>
          <div className="meta-block" data-fade><Label>Social links</Label>
            <p>{SOCIALS.map((s) => (<a key={s.label} href={s.href} className="ulink">{s.label} ↗</a>))}</p></div>
          <div className="meta-block" data-fade><Label>Contact</Label><p>{CONTACT.email}<br />{CONTACT.phone}</p></div>
        </aside>
        <div className="story-main">
          <i className="rule" data-line />
          <Words text={STORY.statement} as="h2" className="story-title" />
          <div className="story-cols">
            {STORY.columns.map((c, i) => (
              <div key={i} data-fade data-delay={i * 0.15}>{c.split("\n\n").map((p, k) => <p key={k}>{p}</p>)}</div>
            ))}
          </div>
          <svg className="story-gfx" viewBox="0 0 400 400" aria-hidden data-parallax="0.3">
            <g fill="none" stroke="#6C2933" strokeWidth="1">
              {[190, 150, 110, 70, 30].map((r) => (<circle key={r} cx="200" cy="200" r={r} />))}
              <path d="M200 8 V392 M8 200 H392" strokeDasharray="2 7" />
            </g>
            <circle cx="200" cy="200" r="14" fill="#6C2933" />
          </svg>
        </div>
      </section>

      {/* ══════════ 03 PEOPLE ══════════ */}
      <section className="people" id="people" data-theme="light">
        <div className="people-head">
          <Label>Our people</Label>
          <Words text={"The people\nbehind the\npossibilities."} as="h2" className="people-title" />
          <p className="people-sub" data-fade>Every idea begins with people who are willing to build something.</p>
        </div>
        <People />
      </section>

      {/* ══════════ 04 PHILOSOPHY ══════════ */}
      <section className="phil" id="philosophy" data-theme="dark">
        <div className="phil-glow" aria-hidden />
        <Label className="phil-lbl">Our philosophy</Label>
        <div className="stmts">
          {PHILOSOPHY.map((s, i) => (
            <div className="stmt" key={s.line}>
              <Words text={s.line} as="h2" className="stmt-t" />
              <p className="stmt-note lbl">0{i + 1} — {s.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════ 05 MISSION / VISION ══════════ */}
      <section className="mv" ref={mvRef} onPointerMove={mvMove} data-theme="light">
        <div className="mv-col">
          <Label>Our mission</Label>
          <Words text="Mission" as="h2" className="mv-title" />
          <i className="rule" data-line />
          <p data-fade>{MISSION}</p>
        </div>
        <div className="mv-mid" aria-hidden>
          <svg viewBox="0 0 200 200">
            <circle className="mv-c1" cx="100" cy="100" r="62" />
            <circle className="mv-c2" cx="100" cy="100" r="62" />
          </svg>
          <span className="lbl">Move to connect</span>
        </div>
        <div className="mv-col right">
          <Label>Our vision</Label>
          <Words text="Vision" as="h2" className="mv-title" />
          <i className="rule" data-line />
          <p data-fade>{VISION}</p>
        </div>
      </section>

      {/* ══════════ 06 JOURNEY ══════════ */}
      <section className="journey" id="journey">
        <div className="journey-head" data-theme="light">
          <Label>Our journey</Label>
          <Words text={"Everything\nstarts\nsomewhere."} as="h2" className="journey-title" />
        </div>
        {TIMELINE.map((t, i) => {
          const dark = i % 2 === 1;
          const person = PEOPLE[t.image % PEOPLE.length];
          return (
            <div key={i} className={`tl-band ${dark ? "dark" : "light"} ${i % 2 ? "flip" : ""}`} data-theme={dark ? "dark" : "light"}>
              <div className="tl-line" aria-hidden><i /><b className="tl-node" /></div>
              <div className="tl-year" data-parallax="0.18">{t.year}</div>
              <div className="tl-body">
                <Label>{String(i + 1).padStart(2, "0")} — {t.label}</Label>
                <p data-fade>{t.text}</p>
              </div>
              <div className="tl-img" data-clip data-parallax="-0.1">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={person.image} alt="" style={{ objectPosition: i % 2 ? person.focus2 : person.focus }} />
                <span className="tone" />
              </div>
            </div>
          );
        })}
      </section>

      {/* ══════════ 07 ECOSYSTEM ══════════ */}
      <section className="ecosystem" id="ecosystem" data-theme="light">
        <Label>Our ecosystem</Label>
        <Words text={"Ideas grow when\npeople come\ntogether."} as="h2" className="eco-title" />
        <Ecosystem />
      </section>

      {/* ══════════ 08 VALUES ══════════ */}
      <section className="values" id="values" data-theme="dark">
        <Label className="v-lbl">Our values</Label>
        <ul className="v-cloud">
          {VALUES.map((v, i) => (
            <li key={v.word} className={`v-${i} ${value === i ? "on" : ""}`}>
              <button
                onMouseEnter={() => setValue(i)} onMouseLeave={() => setValue(null)}
                onFocus={() => setValue(i)} onBlur={() => setValue(null)}
                onClick={() => setValue((c) => (c === i ? null : i))}
                aria-pressed={value === i}
              >
                <span className="v-ring" aria-hidden />
                <span className="v-word" data-drift={i % 2 ? 6 : -6}>{v.word}.</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="v-cap lbl" aria-live="polite">{value === null ? "Hover or tap a value" : `${VALUES[value].word} — ${VALUES[value].text}`}</p>
      </section>

      {/* ══════════ 09 CLOSING ══════════ */}
      <section className="closing" data-theme="dark">
        <div className="cl-photo" aria-hidden data-parallax="0.15">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={PEOPLE[PEOPLE.length - 1].image} alt="" style={{ objectPosition: PEOPLE[PEOPLE.length - 1].focus }} />
        </div>
        <div className="cl-circle" aria-hidden data-parallax="-0.2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={PEOPLE[0].image} alt="" style={{ objectPosition: PEOPLE[0].focus2, transform: `scale(${PEOPLE[0].zoom2})` }} />
        </div>
        <Stamp size={150} text={STAMP_TEXT} className="cl-stamp" />
        <div className="cl-body">
          <Words text={"We’re not just here\nto talk about ideas."} as="h2" className="cl-t1" />
          <Words text={"We’re here\nto build them."} as="h2" className="cl-t2" />
          <p data-fade>Be part of a community that believes in curiosity, collaboration and the power of starting something new.</p>
          <Link href="/" className="cl-cta">Be part of the journey <span>→</span></Link>
        </div>
      </section>

      {/* ══════════ FOOTER ══════════ */}
      <footer className="foot" data-theme="dark">
        <div className="foot-big" data-drift="4">E-SUMMIT ’26</div>
        <i className="rule light" data-line />
        <div className="foot-grid">
          <div><Label>Organised by</Label><p>{ORG.cell}<br />{ORG.college}<br />{ORG.city}</p></div>
          <div><Label>Quick links</Label><p><Link href="/" className="ulink">Home</Link><a href="#story" className="ulink">Our story</a><a href="#people" className="ulink">People</a><a href="#journey" className="ulink">Journey</a></p></div>
          <div><Label>Social</Label><p>{SOCIALS.map((s) => (<a key={s.label} href={s.href} className="ulink">{s.label} ↗</a>))}</p></div>
          <div><Label>Contact</Label><p>{CONTACT.email}<br />{CONTACT.phone}<br />{CONTACT.address}</p></div>
        </div>
        <i className="rule light" />
        <p className="foot-small lbl">© 2026 {ORG.short} · {ORG.cell} · Bengaluru</p>
      </footer>
    </div>
  );
}
