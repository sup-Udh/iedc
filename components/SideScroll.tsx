"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A vertical scroll bar pinned to the side of the screen. Phones hide the native one,
 * so this gives a visible, draggable progress thumb on every device.
 */
export default function SideScroll() {
  const track = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLDivElement>(null);
  const [pct, setPct] = useState(0);
  const [show, setShow] = useState(false); // scrollable at all
  const [awake, setAwake] = useState(false); // recently scrolled / dragging
  const dragging = useRef(false);
  const grab = useRef(0);
  const idle = useRef<number>(0);

  useEffect(() => {
    const doc = document.documentElement;
    let raf = 0;
    const wake = () => {
      setAwake(true);
      window.clearTimeout(idle.current);
      idle.current = window.setTimeout(() => { if (!dragging.current) setAwake(false); }, 1400);
    };
    const layout = () => {
      raf = 0;
      const t = track.current, h = thumb.current;
      if (!t || !h) return;
      const max = doc.scrollHeight - window.innerHeight;
      const can = max > 40;
      setShow((s) => (s === can ? s : can));
      if (!can) return;
      const th = t.clientHeight;
      const size = Math.max(46, Math.min(th, (window.innerHeight / doc.scrollHeight) * th));
      const p = Math.min(1, Math.max(0, window.scrollY / max));
      h.style.height = `${size}px`;
      h.style.transform = `translate3d(0, ${(p * (th - size)).toFixed(1)}px, 0)`;
      setPct(Math.round(p * 100));
    };
    const req = () => { if (!raf) raf = requestAnimationFrame(layout); };
    const onScroll = () => { req(); wake(); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", req);
    const ro = new ResizeObserver(req);
    ro.observe(document.body);
    req();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", req);
      ro.disconnect();
      cancelAnimationFrame(raf);
      window.clearTimeout(idle.current);
    };
  }, []);

  const scrollToY = (clientY: number) => {
    const t = track.current, h = thumb.current;
    if (!t || !h) return;
    const r = t.getBoundingClientRect();
    const size = h.offsetHeight;
    const p = Math.min(1, Math.max(0, (clientY - r.top - grab.current) / Math.max(1, r.height - size)));
    const max = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({ top: p * max, behavior: "instant" as ScrollBehavior });
  };

  const down = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault(); // no text selection while dragging
    const h = thumb.current;
    if (!h) return;
    const hr = h.getBoundingClientRect();
    // grabbing the thumb keeps the finger offset; tapping the rail centres the thumb on it
    grab.current = e.clientY >= hr.top && e.clientY <= hr.bottom ? e.clientY - hr.top : hr.height / 2;
    dragging.current = true;
    setAwake(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    scrollToY(e.clientY);
  };
  const move = (e: React.PointerEvent<HTMLDivElement>) => { if (dragging.current) scrollToY(e.clientY); };
  const up = (e: React.PointerEvent<HTMLDivElement>) => {
    dragging.current = false;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
    window.clearTimeout(idle.current);
    idle.current = window.setTimeout(() => setAwake(false), 900);
  };

  return (
    <div
      ref={track}
      className={`sidescroll ${show ? "has" : ""} ${awake ? "awake" : ""}`}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      role="scrollbar"
      aria-orientation="vertical"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
    >
      <i className="ss-rail" />
      <div ref={thumb} className="ss-thumb">
        <b className="ss-tip">{pct}%</b>
      </div>
    </div>
  );
}
