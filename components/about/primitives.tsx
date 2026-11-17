"use client";

import { createElement } from "react";

/** Splits text into masked words for scroll reveals. "\n" becomes a line break. */
export function Words({
  text,
  as = "h2",
  className = "",
  attr = "data-words",
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
  className?: string;
  attr?: "data-words" | "data-words-load";
}) {
  const lines = text.split("\n");
  return createElement(
    as,
    { className, [attr]: "", "aria-label": text.replace(/\n/g, " ") },
    lines.map((ln, li) => (
      <span key={li} aria-hidden>
        {ln.split(" ").map((w, i) => (
          <span key={i}>
            <span className="w"><span className="wi">{w}</span></span>{" "}
          </span>
        ))}
        {li < lines.length - 1 && <br />}
      </span>
    ))
  );
}

/** Rotating circular text stamp. */
export function Stamp({ size = 200, text, className = "" }: { size?: number; text: string; className?: string }) {
  const id = `st-${text.length}-${size}`;
  return (
    <div className={`stamp ${className}`} style={{ width: size, height: size }} aria-hidden>
      <svg viewBox="0 0 200 200" className="stamp-ring">
        <defs>
          <path id={id} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="0.8" />
        <circle cx="100" cy="100" r="58" fill="none" stroke="currentColor" strokeWidth="0.8" />
        <text fontSize="11.5" letterSpacing="3.6" fill="currentColor" style={{ fontFamily: "var(--sans)", fontWeight: 500 }}>
          <textPath href={`#${id}`}>{text}</textPath>
        </text>
      </svg>
      <svg viewBox="0 0 44 44" className="stamp-core">
        <path d="M22 4 L40 22 L22 40 L4 22 Z" fill="currentColor" />
        <text x="22" y="28.5" textAnchor="middle" fontSize="19" fontWeight="700" fill="var(--stamp-bg, #E5D7C5)" style={{ fontFamily: "var(--serif)" }}>E</text>
      </svg>
    </div>
  );
}

export function Label({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`lbl ${className}`}>{children}</p>;
}
