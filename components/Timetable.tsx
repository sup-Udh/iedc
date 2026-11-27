"use client";

import { useEffect, useRef, useState } from "react";
import { openEvent } from "@/components/EventModal";
import { DETAILS } from "@/lib/eventDetails";
import { JOIN_TARGET } from "@/lib/joinScroll";
import { DAYS, EVENTS, SLOTS, type EventItem, type SlotId } from "@/lib/schedule";

// each day sits on its own environment; cards alternate light / burgundy / dark against it
const THEMES = ["burg", "linen", "burg"] as const;
const CYCLE: Record<(typeof THEMES)[number], ("A" | "B" | "C")[]> = {
  linen: ["B", "C"],
  burg: ["A", "C"],
};
const ORDER: SlotId[] = ["am", "am1", "am2", "pm"];

function EventCard({ ev, v }: { ev: EventItem; v: "A" | "B" | "C" }) {
  const ref = useRef<HTMLElement>(null);
  const form = DETAILS[ev.n]?.form;
  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <article ref={ref} className="tt-card" data-v={v} onPointerMove={onMove} onClick={() => openEvent(ev.n)}>
      <div className="tt-card-top">
        <span className="tt-time">{SLOTS[ev.slot].time}</span>
        <span className="tt-tag">{ev.tag}</span>
      </div>
      <span className="tt-n" aria-hidden>{ev.n}</span>
      <h4>{ev.title}</h4>
      {ev.blurb && <p>{ev.blurb}</p>}
      <div className="tt-actions">
        {form && (
          <a
            className="tt-join"
            href={form}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
          >
            <span>JOIN NOW</span>
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden>
              <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        )}
        <button type="button" className="tt-link">
          <span>{form ? "DETAILS" : "VIEW DETAILS"}</span>
          {!form && (
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden>
              <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </button>
      </div>
    </article>
  );
}

export default function Timetable() {
  const root = useRef<HTMLElement>(null);
  const [activeDay, setActiveDay] = useState(0);
  const railIn = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // slide the highlight pill under the active day tab
  useEffect(() => {
    const place = () => {
      const t = tabs.current[activeDay], r = railIn.current;
      if (!t || !r) return;
      r.style.setProperty("--px", `${t.offsetLeft}px`);
      r.style.setProperty("--pw", `${t.offsetWidth}px`);
    };
    place();
    window.addEventListener("resize", place);
    document.fonts?.ready.then(place).catch(() => {});
    return () => window.removeEventListener("resize", place);
  }, [activeDay]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    // staggered scroll reveals
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.18, rootMargin: "0px 0px -6% 0px" }
    );
    el.querySelectorAll(".rv").forEach((n) => io.observe(n));

    // which day is in view
    const dayEls = Array.from(el.querySelectorAll<HTMLElement>(".tt-day"));
    const numerals = Array.from(el.querySelectorAll<HTMLElement>(".tt-bignum"));
    let raf = 0;
    const tick = () => {
      const mid = window.innerHeight * 0.45;
      let cur = 0;
      dayEls.forEach((d, i) => {
        const r = d.getBoundingClientRect();
        if (r.top <= mid) cur = i;
        // parallax numeral
        const off = (r.top + r.height / 2 - window.innerHeight / 2) * -0.12;
        numerals[i]?.style.setProperty("--py", `${off.toFixed(1)}px`);
      });
      setActiveDay((p) => (p === cur ? p : cur));
      const tr = el.getBoundingClientRect();
      const prog = Math.min(1, Math.max(0, (window.innerHeight * 0.5 - tr.top) / Math.max(1, tr.height - window.innerHeight * 0.3)));
      el.style.setProperty("--tt-prog", prog.toFixed(4));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    tick();
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // scroll so the day heading lands just under the floating tabs
  const goTo = (id: string) => {
    const day = document.getElementById(id);
    const head = day?.querySelector<HTMLElement>(".tt-day-head");
    const rail = root.current?.querySelector<HTMLElement>(".tt-rail");
    if (!day || !head || !rail) return;
    const y = head.getBoundingClientRect().top + window.scrollY - rail.getBoundingClientRect().bottom - 20;
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  };

  return (
    <section ref={root} className="tt" id="timetable" aria-label="Event timetable">
      <div className="tt-bg" aria-hidden>
        <i className="tt-ring r1" /><i className="tt-ring r2" /><i className="tt-ring r3" />
      </div>
      <svg className="tt-stamp" viewBox="0 0 200 200" aria-hidden>
        <defs><path id="stampC" d="M100 100 m-74 0 a74 74 0 1 1 148 0 a74 74 0 1 1 -148 0" /></defs>
        <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="100" cy="100" r="52" fill="none" stroke="currentColor" strokeWidth="0.8" />
        <text fontSize="13" letterSpacing="5.2" fill="currentColor" fontFamily="var(--sans)" fontWeight="600"><textPath href="#stampC">E-SUMMIT &apos;26 · BENGALURU · 01–03 DEC · THE INVESTOR&apos;S TABLE ·</textPath></text>
        <path d="M100 76 L124 100 L100 124 L76 100 Z" fill="currentColor" />
      </svg>

      <header className="tt-head">
        <p className="meta rv">02 // THE TIMETABLE</p>
        <p className="tt-sub rv" style={{ "--i": 1 } as React.CSSProperties}>
          01–03 December 2026 · Dayananda Sagar College of Engineering, Bengaluru
        </p>
      </header>

      <nav className="tt-rail" aria-label="Jump to day" data-th={THEMES[activeDay]}>
        <div className="tt-rail-in" ref={railIn}>
          <span className="tt-rail-pill" aria-hidden />
          {DAYS.map((d, i) => (
            <button
              key={d.id}
              ref={(el) => { tabs.current[i] = el; }}
              className={i === activeDay ? "on" : ""}
              onClick={() => goTo(d.id)}
              aria-current={i === activeDay}
            >
              <b>{d.label}</b>
              <span>{d.date}</span>
            </button>
          ))}
          <span className="tt-rail-fill" aria-hidden />
        </div>
        <p className="tt-rail-now" key={activeDay} aria-live="polite">
          <i aria-hidden />{DAYS[activeDay].weekday} · <b>{DAYS[activeDay].theme}</b>
        </p>
      </nav>

      <div className="tt-days">
        {DAYS.map((d, di) => {
          const evs = EVENTS.filter((e) => e.day === d.label);
          const cycle = CYCLE[THEMES[di]];
          let k = 0;
          const slots = ORDER.map((id) => ({ id, evs: evs.filter((x) => x.slot === id) })).filter((x) => x.evs.length);
          const lunchAt = slots.findIndex((x) => x.id === "pm");
          return (
            <section key={d.id} id={d.id} className="tt-day" data-th={THEMES[di]} aria-labelledby={`${d.id}-h`}>
              <span className="tt-bignum" aria-hidden>{d.num}</span>
              <div className="tt-day-head rv">
                <p className="meta">{d.weekday} · {d.date} 2026 · {evs.length} SESSIONS</p>
                <h3 id={`${d.id}-h`}><span className="tt-dlabel">DAY</span><span className="tt-dnum">{d.label.slice(4)}</span><em>{d.theme}</em></h3>
              </div>

              <div className="tt-slots">
                {slots.map((sl, si) => (
                  <div key={sl.id} id={di === 0 && sl.id === "pm" ? JOIN_TARGET : undefined}>
                    {si === lunchAt && lunchAt > 0 && (
                      <div className="tt-lunch rv" aria-label="Lunch break">
                        <span>1:00 – 2:00 PM</span><b>LUNCH</b><i aria-hidden />
                      </div>
                    )}
                    <div className="tt-slot-row">
                      <div className="tt-slot-time rv">
                        <span className="tt-node" aria-hidden />
                        <b>{SLOTS[sl.id].start}</b>
                        <small>to {SLOTS[sl.id].end}</small>
                      </div>
                      <div className={`tt-grid n${Math.min(sl.evs.length, 3)}`}>
                        {sl.evs.map((ev, j) => (
                          <div key={ev.n} className="tt-slot rv" style={{ "--i": j } as React.CSSProperties}>
                            <EventCard ev={ev} v={cycle[k++ % cycle.length]} />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
}
