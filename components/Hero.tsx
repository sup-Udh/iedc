"use client";

import { useEffect, useRef, useState } from "react";
import { Backdrop, openEvent } from "@/components/EventModal";
import { DETAILS } from "@/lib/eventDetails";
import { DAYS, HERO_EVENTS as EVENTS, SLOTS } from "@/lib/schedule";
import Navbar from "./Navbar";
import VolumeControl from "./VolumeControl";

const TAGLINE = "The future is built by those who begin.".split(" ");
const CHAPTERS = ["01 // THE IGNITION", "02 // THE SYNDICATE", "03 // DEAL MANIFEST"];
const clamp = (v: number, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const smooth = (t: number) => t * t * (3 - 2 * t);

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const vbox = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const heroUi = useRef<HTMLDivElement>(null);
  const shelfRef = useRef<HTMLDivElement>(null);
  const marq1 = useRef<HTMLDivElement>(null);
  const marq2 = useRef<HTMLDivElement>(null);
  const caption = useRef<HTMLDivElement>(null);
  const railFill = useRef<HTMLElement>(null);
  const [total, setTotal] = useState(5000);
  const [trailer, setTrailer] = useState(false);
  const [chapter, setChapter] = useState(0);
  const [active, setActive] = useState(-1);
  const [videoOk, setVideoOk] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [volume, setVolume] = useState(0.6);
  const mutedRef = useRef(true);
  const geo = useRef({ p1Len: 0, stride: 1, maxX: 0, trackLeft: 0, pitch: 1, cw: 0, vw: 0, mobile: false });

  // ---------- mouse parallax + tagline glow ----------
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(hover: none)").matches) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>(".tag-word"));
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0, mx = -9999, my = -9999;
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
      mx = e.clientX;
      my = e.clientY;
    };
    const tick = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      el.style.setProperty("--px", cx.toFixed(4));
      el.style.setProperty("--py", cy.toFixed(4));
      for (const w of words) {
        const r = w.getBoundingClientRect();
        const d = Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2));
        w.style.setProperty("--glow", Math.max(0, 1 - d / 200).toFixed(3));
      }
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  // ---------- scroll choreography ----------
  useEffect(() => {
    let cw0 = 0, pitch = 1, isMob = false, trackW0 = 0;
    let vw = 0, vh = 0, p1Len = 0, maxX = 0, vidW = 0, vidH = 0, L0 = 0, trackLeft = 0;
    let lastW = 0;
    let target = 0, smoothY = 0, raf = 0, lastChapter = -1, lastActive = -1;

    const measure = () => {
      vw = window.innerWidth;
      // stage is 100svh: stable even when mobile browser toolbars show/hide
      vh = stage.current?.clientHeight || window.innerHeight;
      lastW = vw;
      const mobile = vw < 860;
      vidW = mobile ? vw * 0.84 : Math.min(vw * 0.4, 720);
      vidH = mobile ? vh * 0.46 : vh * 0.62;
      L0 = mobile ? (vw - vidW) / 2 : vw * 0.07;
      const cw = mobile ? Math.min(vw * 0.74, 320) : 340;
      const gap = mobile ? 16 : 24;
      root.current?.style.setProperty("--cw", `${cw}px`);
      root.current?.style.setProperty("--gap", `${gap}px`);
      trackLeft = L0 + vidW + gap;
      const trackW = EVENTS.length * cw + (EVENTS.length - 1) * gap;
      maxX = Math.max(0, trackLeft + trackW + L0 - vw);
      // phones: scroll far enough that the last card ends up centred, and track the centred card
      cw0 = cw; pitch = cw + gap; isMob = mobile; trackW0 = trackW;
      if (mobile) maxX = Math.max(0, trackLeft + (EVENTS.length - 1) * pitch + cw / 2 - vw / 2);
      p1Len = vh * 0.9;
      geo.current = { p1Len, stride: (maxX + 1) / EVENTS.length, maxX, trackLeft, pitch: cw + gap, cw, vw, mobile };
      setTotal(vh + p1Len + maxX + vh * 0.15);
      if (track.current) track.current.style.left = `${trackLeft}px`;
    };

    const apply = (s: number) => {
      const p1 = smooth(clamp(s / p1Len));
      const x = clamp(s - p1Len, 0, maxX);
      const prog = clamp(s / Math.max(1, p1Len + maxX));

      // video box: full-bleed -> inline card -> scrolls away with the track
      const vb = vbox.current;
      if (vb) {
        const w = vw + (vidW - vw) * p1;
        const h = vh + (vidH - vh) * p1;
        const left = L0 * p1;
        const top = ((vh - vidH) / 2) * p1;
        vb.style.width = `${w}px`;
        vb.style.height = `${h}px`;
        vb.style.transform = `translate3d(${left - x}px, ${top}px, 0)`;
        vb.style.borderRadius = `${p1 * 22}px`;
        vb.style.boxShadow = `0 30px 90px -20px rgba(0,0,0,${0.7 * p1}), 0 0 0 1px rgba(238,234,238,${0.14 * p1})`;
      }
      if (track.current) {
        track.current.style.transform = `translate3d(${-x}px, 0, 0)`;
        track.current.style.opacity = String(clamp((p1 - 0.55) / 0.45));
      }
      if (heroUi.current) {
        const o = 1 - clamp(p1 / 0.4);
        heroUi.current.style.opacity = String(o);
        heroUi.current.style.transform = `translate3d(0, ${-p1 * 70}px, 0)`;
        heroUi.current.style.visibility = o <= 0.01 ? "hidden" : "visible";
      }
      if (shelfRef.current) {
        const o = 1 - clamp(p1 / 0.3);
        shelfRef.current.style.opacity = String(o);
        shelfRef.current.style.visibility = o <= 0.01 ? "hidden" : "visible";
      }
      // moving marquee type behind the card
      const mo = clamp((p1 - 0.25) / 0.75);
      if (marq1.current) {
        marq1.current.style.opacity = String(mo);
        marq1.current.style.transform = `translate3d(${-s * 0.55}px,0,0)`;
      }
      if (marq2.current) {
        marq2.current.style.opacity = String(mo * 0.9);
        marq2.current.style.transform = `translate3d(${s * 0.4 - 1600}px,0,0)`;
      }
      if (caption.current) caption.current.style.opacity = String(clamp((p1 - 0.6) / 0.4));
      if (railFill.current) railFill.current.style.transform = `scaleX(${prog})`;

      const ch = p1 < 0.5 ? 0 : x < maxX - 10 ? 1 : 2;
      if (ch !== lastChapter) { lastChapter = ch; setChapter(ch); }
      const cardStride = (EVENTS.length > 1 ? (maxX + 1) / (EVENTS.length) : 1);
      const mobIdx = Math.round((vw / 2 + x - trackLeft - cw0 / 2) / Math.max(pitch, 1));
      const ai = p1 < 0.9 ? -1 : isMob ? clamp(mobIdx, 0, EVENTS.length - 1) : Math.min(EVENTS.length - 1, Math.floor(x / Math.max(cardStride, 1)));
      if (ai !== lastActive) { lastActive = ai; setActive(ai); }
    };

    const coarse = window.matchMedia("(hover: none)").matches;
    const loop = () => {
      smoothY += (target - smoothY) * (coarse ? 1 : 0.14);
      if (Math.abs(target - smoothY) < 0.1) smoothY = target;
      apply(smoothY);
      raf = requestAnimationFrame(loop);
    };
    const onScroll = () => { target = window.scrollY; };
    const onResize = () => {
      // ignore height-only resizes (mobile address bar) to avoid layout jumps
      if (window.innerWidth === lastW) return;
      measure();
      onScroll();
    };

    measure();
    target = smoothY = window.scrollY;
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // apply volume / mute to the background video
  useEffect(() => {
    mutedRef.current = muted;
    const v = video.current;
    if (!v) return;
    v.volume = volume;
    v.muted = muted;
    if (!muted && v.paused) v.play().catch(() => {});
  }, [muted, volume, videoOk]);

  // Start the background video the instant possible. React doesn't reliably emit the
  // `muted` attribute, which makes browsers block autoplay, so force it imperatively
  // and retry on any first interaction if the browser still refuses.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    v.playsInline = true;
    const tryPlay = () => {
      if (!v.paused) return;
      v.muted = mutedRef.current;
      v.play().catch(() => {
        // autoplay with sound refused: fall back to muted so the picture still plays
        if (!v.muted) { v.muted = true; v.play().catch(() => {}); }
      });
    };
    const evs = ["pointerdown", "touchstart", "keydown", "scroll", "wheel"] as const;
    const onGesture = () => {
      tryPlay();
      if (!v.paused) evs.forEach((e) => window.removeEventListener(e, onGesture));
    };
    evs.forEach((e) => window.addEventListener(e, onGesture, { passive: true }));
    const onVis = () => document.visibilityState === "visible" && tryPlay();
    document.addEventListener("visibilitychange", onVis);
    tryPlay();
    if (!v.paused || v.readyState >= 2) setPlaying(true);
    return () => {
      evs.forEach((e) => window.removeEventListener(e, onGesture));
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [videoOk]);

  useEffect(() => {
    if (!trailer) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setTrailer(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [trailer]);

  const openTrailer = () => {
    setTrailer(true);
    setMuted(true);
    video.current?.play().catch(() => {});
  };

  // phones: swipe left/right on the stage to move through the events (page scroll follows the finger)
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    let sx = 0, sy = 0, lx = 0, mode: "" | "h" | "v" = "", snap = 0;
    const range = () => {
      const top = (root.current?.getBoundingClientRect().top ?? 0) + window.scrollY;
      const s = window.scrollY - top;
      return s >= geo.current.p1Len * 0.55 && s <= geo.current.p1Len + geo.current.maxX + 40;
    };
    const start = (e: TouchEvent) => {
      if (window.innerWidth >= 860) return;
      window.clearTimeout(snap);
      sx = lx = e.touches[0].clientX; sy = e.touches[0].clientY; mode = "";
    };
    const move = (e: TouchEvent) => {
      if (window.innerWidth >= 860 || !range()) return;
      const t = e.touches[0];
      if (!mode) {
        const dx = Math.abs(t.clientX - sx), dy = Math.abs(t.clientY - sy);
        if (dx < 8 && dy < 8) return;
        mode = dx > dy * 1.2 ? "h" : "v";
      }
      if (mode !== "h") return;
      window.scrollBy({ top: (lx - t.clientX) * 1.0, behavior: "instant" as ScrollBehavior });
      lx = t.clientX;
    };
    const end = () => {
      if (mode !== "h") return;
      mode = "";
      snap = window.setTimeout(() => {
        const g = geo.current;
        const top = (root.current?.getBoundingClientRect().top ?? 0) + window.scrollY;
        const x = window.scrollY - top - g.p1Len;
        const i = Math.round((g.vw / 2 + x - g.trackLeft - g.cw / 2) / Math.max(g.pitch, 1));
        goCardRef.current(Math.min(EVENTS.length - 1, Math.max(0, i)));
      }, 120);
    };
    el.addEventListener("touchstart", start, { passive: true });
    el.addEventListener("touchmove", move, { passive: true });
    el.addEventListener("touchend", end, { passive: true });
    el.addEventListener("touchcancel", end, { passive: true });
    return () => {
      window.clearTimeout(snap);
      el.removeEventListener("touchstart", start);
      el.removeEventListener("touchmove", move);
      el.removeEventListener("touchend", end);
      el.removeEventListener("touchcancel", end);
    };
  }, []);

  // jump the scroll to a given card (used by the fill layer's dots)
  const goCardRef = useRef<(i: number) => void>(() => {});
  const activeRef = useRef(-1);
  activeRef.current = active;
  const goCard = (i: number) => {
    const top = (root.current?.getBoundingClientRect().top ?? 0) + window.scrollY;
    const g = geo.current;
    // phones: centre card i on screen; desktop: evenly spaced stops
    const x = g.mobile ? g.trackLeft + i * g.pitch + g.cw / 2 - g.vw / 2 : (i + 0.5) * g.stride;
    window.scrollTo({ top: top + g.p1Len + Math.min(Math.max(x, 0), g.maxX), behavior: "smooth" });
  };

  goCardRef.current = goCard;

  const marqueeText = "E-SUMMIT '26 ✦ THE INVESTOR'S TABLE ✦ ";

  return (
    <section ref={root} className="exp" id="top" style={{ height: total }}>
      <div className="stage" ref={stage}>
        {/* poster behind everything */}
        <div className="bg-poster" aria-hidden />

        {/* scroll-driven moving type */}
        <div className="marquee" aria-hidden>
          <div className="mrow" ref={marq1}>{marqueeText.repeat(6)}</div>
          <div className="mrow outline" ref={marq2}>{marqueeText.repeat(6)}</div>
        </div>

        {/* video: full-bleed hero -> inline card */}
        <div className="vbox" ref={vbox}>
          {videoOk && (
            <video
              ref={video}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster="/media/poster.svg"
              onError={() => setVideoOk(false)}
              onLoadedData={() => { setPlaying(true); video.current?.play().catch(() => {}); }}
              onCanPlay={() => video.current?.play().catch(() => {})}
              onPlaying={() => setPlaying(true)}
              className={`bg-video ${playing ? "ready" : ""}`}
            >
              <source src="/media/hero.mp4" type="video/mp4" />
            </video>
          )}
          <div className="grade" />
          <div className="vcap" ref={caption}>
            <span><i className="rec" /> DOSSIER FILM</span>
            <button onClick={openTrailer}>PLAY WITH SOUND ▶</button>
          </div>
        </div>

        {/* hero-only atmosphere + text */}
        <div ref={heroUi} className="hero-ui">
          <div className="scrim" />
          <div className="content">
            <p className="kicker px-layer rise" style={{ "--d": 1, animationDelay: "0.2s" } as React.CSSProperties}>
              <span className="live" /> BENGALURU • 01–03 DEC 2026
            </p>

            <h1 className="headline px-layer" style={{ "--d": 2 } as React.CSSProperties} aria-label="E-SUMMIT '26">
              <span className="mask"><span className="word shimmer" style={{ animationDelay: "0.35s" }}>E-SUMMIT</span></span>{" "}
              <span className="mask"><span className="word shimmer" style={{ animationDelay: "0.55s" }}>&apos;26</span></span>
            </h1>

            <p className="tagline px-layer" style={{ "--d": 1.4 } as React.CSSProperties}>
              {TAGLINE.map((w, i) => (
                <span className="mask" key={i}>
                  <span className="word tag-word" style={{ animationDelay: `${0.9 + i * 0.12}s` }}>{w}</span>
                </span>
              ))}
            </p>
          </div>
        </div>

        {/* events lined up */}
        <div className="track" ref={track}>
          {EVENTS.map((ev, i) => (
            <article key={ev.n} data-v={"ABC"[i % 3]} className={`ev ${i === active ? "on" : ""}`} onClick={() => openEvent(ev.n)}>
              <div className="ev-top">
                <span>{ev.day} • {SLOTS[ev.slot].start}</span>
                <span className="ev-tag">{ev.tag}</span>
              </div>
              <div className="ev-n">{String(i + 1).padStart(2, "0")}</div>
              <div>
                <h3>{ev.title}</h3>
                {ev.blurb && <p>{ev.blurb}</p>}
                <button type="button" className="ev-link"><span>VIEW DETAILS</span><svg viewBox="0 0 24 24" width="15" height="15" className="ev-arrow" aria-hidden><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
              </div>
            </article>
          ))}
        </div>

        {/* the card you are on grows to fill the screen */}
        {(() => {
          const ev = EVENTS[active];
          const d = ev && DETAILS[ev.n];
          const day = ev && DAYS.find((x) => x.label === ev.day);
          return (
            <div
              className="fill"
              style={{ "--ac": d?.accent ?? "#e5d7c5" } as React.CSSProperties}
            >
              {ev && d && (
                <div className="fill-in" key={ev.n} onClick={() => openEvent(ev.n)}>
                  <Backdrop fx={d.fx} />
                  <span className="fill-num" aria-hidden>{String(active + 1).padStart(2, "0")}</span>
                  <div className="fill-copy">
                    <p className="fill-kind"><b>{String(active + 1).padStart(2, "0")}</b> / {EVENTS.length} <span>{d.kind}</span></p>
                    <h3 className="fill-title">{ev.title}</h3>
                    <p className="fill-desc">{d.desc}</p>
                    <div className="fill-chips">
                      <span>{day?.date} · {day?.weekday}</span>
                      <span>{SLOTS[ev.slot].time}</span>
                    </div>
                    <span className="fill-cta">
                      TAP FOR DETAILS &amp; {d.form ? "JOIN" : "TIMINGS"}
                      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </span>
                  </div>
                </div>
              )}
              <div className="fill-dots">
                {EVENTS.map((x, i) => (
                  <button key={x.n} className={i === active ? "on" : ""} onClick={() => goCard(i)} aria-label={`Go to ${x.title}`} />
                ))}
              </div>
            </div>
          );
        })()}

        <Navbar active="home">
          <VolumeControl volume={volume} muted={muted} onVolume={setVolume} onMuted={setMuted} />
        </Navbar>

        {/* hero-only scroll cue */}
        <div className="shelf" ref={shelfRef}>
          <span className="scroll-cue">SCROLL <span className="bounce">↓</span></span>
        </div>

        {/* progress line + current chapter */}
        <div className="rail">
          <span className="chapter-now">{CHAPTERS[chapter]}</span>
          <span className="rail-line"><i ref={railFill} /></span>
        </div>
      </div>

      {trailer && (
        <div className="modal" role="dialog" aria-modal="true" onClick={() => setTrailer(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="close" onClick={() => setTrailer(false)} aria-label="Close trailer">✕</button>
            {videoOk ? (
              <video src="/media/hero.mp4" controls autoPlay playsInline poster="/media/poster.svg" onError={() => setVideoOk(false)} />
            ) : (
              <div className="no-video"><p className="meta">DOSSIER FILM</p></div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
