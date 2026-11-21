"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { DAYS, EVENTS, SLOTS, type EventItem } from "@/lib/schedule";
import { DETAILS } from "@/lib/eventDetails";

const OPEN_EVT = "open-event";

/** call from any card: opens the dialog for event `n` (e.g. "07") */
export function openEvent(n: string) {
  window.dispatchEvent(new CustomEvent(OPEN_EVT, { detail: n }));
}

export function Backdrop({ fx }: { fx: string }) {
  const n = fx === "dominoes" ? 12 : fx === "bars" ? 16 : fx === "network" ? 14 : fx === "pulse" ? 4 : fx === "grid" ? 8 : 0;
  return (
    <div className={`em-fx em-fx-${fx}`} aria-hidden>
      <i className="em-orb o1" /><i className="em-orb o2" /><i className="em-orb o3" />
      {fx === "zigzag" && (
        <svg viewBox="0 0 400 200" preserveAspectRatio="none" className="em-zig">
          <polyline points="0,150 40,120 80,140 120,70 160,100 200,40 240,90 280,60 320,110 360,30 400,60" />
        </svg>
      )}
      {fx === "spot" && <><i className="em-beam b1" /><i className="em-beam b2" /></>}
      {Array.from({ length: n }, (_, i) => (
        <i key={i} className="em-p" style={{ "--k": i, "--n": n } as React.CSSProperties} />
      ))}
    </div>
  );
}

export default function EventModal() {
  const [ev, setEv] = useState<EventItem | null>(null);
  const [shown, setShown] = useState(false);
  const [mounted, setMounted] = useState(false);
  const body = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => setMounted(true), []);

  const close = useCallback(() => {
    setShown(false);
    window.setTimeout(() => setEv(null), 380);
  }, []);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const n = (e as CustomEvent<string>).detail;
      const found = EVENTS.find((x) => x.n === n);
      if (!found) return;
      lastFocus.current = document.activeElement as HTMLElement;
      setEv(found);
      requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
    };
    window.addEventListener(OPEN_EVT, onOpen);
    return () => window.removeEventListener(OPEN_EVT, onOpen);
  }, []);

  // lock page scroll + esc to close
  useEffect(() => {
    if (!ev) return;
    const html = document.documentElement;
    const prevH = html.style.overflow;
    const prevB = document.body.style.overflow;
    html.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", key);
    body.current?.scrollTo(0, 0);
    return () => {
      html.style.overflow = prevH;
      document.body.style.overflow = prevB;
      window.removeEventListener("keydown", key);
      lastFocus.current?.focus?.();
    };
  }, [ev, close]);

  if (!mounted || !ev) return null;
  const d = DETAILS[ev.n];
  const day = DAYS.find((x) => x.label === ev.day)!;
  const slot = SLOTS[ev.slot];
  const venue = d?.venue ?? "Dayananda Sagar College of Engineering, Bengaluru";

  return createPortal(
    <div
      className={`em ${shown ? "show" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="em-title"
      style={{ "--ac": d?.accent ?? "#e5d7c5" } as React.CSSProperties}
    >
      <div className="em-scrim" onClick={close} />
      <div className="em-panel">
        <Backdrop fx={d?.fx ?? "aurora"} />
        <button className="em-x" onClick={close} aria-label="Close">
          <svg viewBox="0 0 24 24" width="20" height="20"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        </button>

        <div className="em-body" ref={body}>
          <div className="em-glass">
            <p className="em-kind em-in" style={{ "--d": 0 } as React.CSSProperties}>
              <span>{ev.n}</span> {d?.kind ?? ev.tag}
            </p>
            <h2 id="em-title" className="em-title em-in" style={{ "--d": 1 } as React.CSSProperties}>{ev.title}</h2>
            {(d?.desc || ev.blurb) && (
              <p className="em-desc em-in" style={{ "--d": 2 } as React.CSSProperties}>{d?.desc ?? ev.blurb}</p>
            )}

            <dl className="em-facts em-in" style={{ "--d": 3 } as React.CSSProperties}>
              <div><dt>Date</dt><dd>{day.date} 2026<small>{day.weekday}</small></dd></div>
              <div><dt>Time</dt><dd>{slot.time}</dd></div>
              <div className="wide"><dt>Venue</dt><dd>{venue}</dd></div>
            </dl>

            {d?.points && (
              <ul className="em-points em-in" style={{ "--d": 4 } as React.CSSProperties}>
                {d.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            )}

            {d?.contacts && (
              <div className="em-contacts em-in" style={{ "--d": 5 } as React.CSSProperties}>
                <h3>For queries, contact</h3>
                {d.contacts.map((c) => (
                  <a key={c.phone} href={`tel:+91${c.phone}`}>
                    <b>{c.name}</b><span>{c.phone.replace(/(\d{5})(\d{5})/, "$1 $2")}</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="em-foot">
          {d?.form ? (
            <a className="em-join" href={d.form} target="_blank" rel="noopener noreferrer">
              <span>JOIN NOW</span>
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
          ) : (
            <span className="em-join off">REGISTRATION OPENING SOON</span>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
