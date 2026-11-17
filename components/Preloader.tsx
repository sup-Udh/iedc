"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const KEY = "es26-intro";

/**
 * THE IGNITION — ~2s logo ident. Plays once per session, before the homepage is revealed.
 * The SSR markup covers the page immediately (no flash); an inline script in the layout
 * flags returning visitors / no-JS so the overlay never blocks.
 */
export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const el = root.current;
    const html = document.documentElement;
    if (!el) return;
    if (html.dataset.intro === "done") { setGone(true); return; }

    const q = <T extends Element>(s: string) => el.querySelector<T>(s)!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let killed = false;
    let tl: gsap.core.Timeline | undefined;
    let reveal: gsap.core.Timeline | undefined;

    const finish = () => {
      if (killed) return;
      killed = true;
      try { sessionStorage.setItem(KEY, "1"); } catch {}
      html.dataset.intro = "done";
      setGone(true);
    };
    const failsafe = window.setTimeout(finish, 6000);

    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
    const fontsReady = Promise.race([document.fonts?.ready ?? Promise.resolve(), sleep(1500)]);
    const assetsReady = () => {
      const v = document.querySelector<HTMLVideoElement>(".bg-video");
      if (!v || v.readyState >= 2) return Promise.resolve();
      return Promise.race([new Promise((r) => v.addEventListener("loadeddata", r, { once: true })), sleep(900)]);
    };

    (async () => {
      await fontsReady;
      if (killed) return;

      if (reduce) {
        // reduced motion: static logo, simple fades
        gsap.set(el.querySelectorAll(".i-draw,.i-e,.i-type,.i-year"), { clearProps: "all" });
        gsap.set(q(".i-outer"), { strokeDashoffset: 0 });
        gsap.set([q(".i-inner"), q(".i-e"), q(".i-dot"), q(".i-type"), q(".i-year")], { opacity: 1 });
        tl = gsap.timeline({ onComplete: () => { assetsReady().then(() => {
          reveal = gsap.timeline({ onComplete: finish }).to(el, { opacity: 0, duration: 0.3 });
        }); } });
        tl.fromTo(q(".i-logo"), { opacity: 0 }, { opacity: 1, duration: 0.3 }).to({}, { duration: 0.4 });
        return;
      }

      // ---- measure final layout so nothing shifts while letter-spacing animates ----
      const group = q<HTMLElement>(".i-logo");
      const markW = q<HTMLElement>(".i-mark").offsetWidth;
      const type = q<HTMLElement>(".i-type");
      const typeW = type.offsetWidth;
      type.style.width = `${typeW}px`;
      const shift = (markW + 14 + typeW) / 2 - markW / 2; // start with emblem centred
      gsap.set(group, { x: shift });
      gsap.set(type, { clipPath: "inset(0 100% 0 0)" });
      gsap.set(q(".i-name"), { letterSpacing: "0.44em" });

      const E = "power3.out";
      tl = gsap.timeline({
        defaults: { ease: E },
        onComplete: () => {
          assetsReady().then(() => {
            if (killed) return;
            // ---- stage 5: radial burgundy reveal ----
            const vars = { r: 0 };
            reveal = gsap.timeline({ onComplete: finish });
            reveal
              .to(q(".i-ring"), { opacity: 1, scale: 1, duration: 0.01 }, 0)
              .to(q(".i-ring"), { scale: 9, opacity: 0, duration: 0.5, ease: "power2.in" }, 0)
              .to(group, { scale: 1.06, opacity: 0, duration: 0.3, ease: "power2.in" }, 0)
              .to(vars, {
                r: 150, duration: 0.5, ease: "power2.inOut",
                onUpdate: () => el.style.setProperty("--r", `${vars.r}%`),
              }, 0);
          });
        },
      });

      // stage 1 — the spark (0–300ms)
      tl.fromTo(q(".i-glow"), { opacity: 0, scale: 0.15 }, { opacity: 1, scale: 1, duration: 0.9, ease: "power2.out" }, 0)
        .fromTo(q(".i-spark"), { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.22, ease: "power2.out" }, 0.02)
        // stage 2 — the emblem (300–800ms)
        .to(q(".i-spark"), { opacity: 0, scale: 2.4, duration: 0.3, ease: "power2.in" }, 0.28)
        .to(q(".i-outer"), { strokeDashoffset: 0, duration: 0.5, ease: "power2.inOut" }, 0.3)
        .fromTo(q(".i-dot"), { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.25, transformOrigin: "50% 50%", ease: "back.out(2)" }, 0.6)
        .fromTo(q(".i-inner"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power1.out" }, 0.45)
        .fromTo(q(".i-e"), { opacity: 0, scale: 0.82 }, { opacity: 1, scale: 1, duration: 0.4, transformOrigin: "22px 22px" }, 0.5)
        .fromTo(q(".i-streak-m"), { xPercent: -140 }, { xPercent: 140, duration: 0.45, ease: "power2.inOut" }, 0.55)
        // stage 3 — the wordmark (800–1400ms)
        .to(group, { x: 0, duration: 0.6, ease: "power3.inOut" }, 0.8)
        .to(type, { clipPath: "inset(0 0% 0 0)", duration: 0.55, ease: "power3.inOut" }, 0.82)
        .to(q(".i-name"), { letterSpacing: "0.26em", duration: 0.6, ease: "power3.out" }, 0.8)
        .fromTo(q(".i-year"), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.35 }, 1.2)
        // stage 4 — the signature flash (1400–1800ms)
        .to(q(".i-glow"), { scale: 1.45, opacity: 1, duration: 0.4, ease: "power2.out" }, 1.4)
        .fromTo(q(".i-pulse"), { opacity: 0.8, scale: 0.4 }, { opacity: 0, scale: 2.2, duration: 0.45, ease: "power2.out" }, 1.4)
        .fromTo(q(".i-streak-l"), { xPercent: -130 }, { xPercent: 130, duration: 0.45, ease: "power2.inOut" }, 1.42)
        .to({}, { duration: 0.1 }, 1.8);
    })();

    return () => {
      killed = true;
      clearTimeout(failsafe);
      tl?.kill();
      reveal?.kill();
    };
  }, []);

  if (gone) return null;

  return (
    <div ref={root} className="intro" role="presentation" aria-hidden>
      <div className="i-glow" />
      <i className="i-pulse" />
      <i className="i-ring" />
      <i className="i-spark" />
      <div className="i-stage">
        <div className="i-logo">
          <div className="i-mark">
            <svg viewBox="0 0 44 44" className="i-svg">
              <defs>
                <linearGradient id="ilg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#EEEAEE" />
                  <stop offset="1" stopColor="#C7B29C" />
                </linearGradient>
              </defs>
              <path className="i-outer" d="M22 2 L42 22 L22 42 L2 22 Z" pathLength={1} fill="none" stroke="url(#ilg)" strokeWidth="1.4" />
              <path className="i-inner" d="M22 8.5 L35.5 22 L22 35.5 L8.5 22 Z" fill="rgba(108,41,51,0.55)" stroke="#C7B29C" strokeOpacity="0.55" strokeWidth="0.8" />
              <circle className="i-dot" cx="22" cy="2" r="1.6" fill="#f2f5d8" />
              <text className="i-e" x="22" y="28.2" textAnchor="middle" fontSize="19" fontWeight="700" fill="#EEEAEE" style={{ fontFamily: "var(--serif)" }}>E</text>
            </svg>
            <span className="i-streak-m" />
          </div>
          <div className="i-type">
            <span className="i-name">E<i>·</i>SUMMIT</span>
            <span className="i-year">&apos;26</span>
            <span className="i-streak-l" />
          </div>
        </div>
      </div>
    </div>
  );
}
