"use client";

import { useState } from "react";
import { ECOSYSTEM } from "@/lib/aboutContent";

const BODY = ["#6C2933", "#632836", "#9B6471", "#451F2B", "#C7B29C", "#161219", "#3B1B23"];

/** Small flat-vector person with a role accessory. All motion is CSS (see .fig-* in about.css). */
function Figure({ id, color }: { id: string; color: string }) {
  return (
    <svg viewBox="0 0 120 190" className={`fig fig-${id}`} aria-hidden>
      <ellipse cx="60" cy="182" rx="34" ry="5" fill="#161219" opacity="0.12" />
      {/* back arm (gesturing) */}
      <g className="fig-arm">
        <rect x="76" y="86" width="12" height="44" rx="6" fill={color} transform="rotate(-24 82 90)" />
        <circle cx="96" cy="128" r="6" fill="#E5D7C5" />
      </g>
      {/* torso */}
      <path d="M30 176 C30 118 40 92 60 92 C80 92 90 118 90 176 Z" fill={color} />
      <rect x="23" y="96" width="12" height="46" rx="6" fill={color} transform="rotate(14 29 100)" />
      <g className="fig-head">
        <rect x="53" y="76" width="14" height="16" rx="5" fill="#E5D7C5" />
        <circle cx="60" cy="62" r="22" fill="#F2F5D8" stroke="#161219" strokeWidth="1.2" />
        <path d="M38 58 C40 38 80 36 82 58 C70 48 52 50 38 58 Z" fill="#161219" />
      </g>
      {/* accessory */}
      {id === "founders" && (<g className="acc acc-float"><circle cx="96" cy="40" r="12" fill="#F2F5D8" stroke="#6C2933" strokeWidth="1.5" /><rect x="91" y="52" width="10" height="6" rx="2" fill="#6C2933" /><path d="M96 28v-7M84 40h-7M108 40h7M87 31l-5-5M105 31l5-5" stroke="#9B6471" strokeWidth="1.5" strokeLinecap="round" className="rays" /></g>)}
      {id === "investors" && (<g className="acc acc-float"><ellipse cx="98" cy="48" rx="13" ry="4.5" fill="#C7B29C" /><ellipse cx="98" cy="42" rx="13" ry="4.5" fill="#E5D7C5" /><ellipse cx="98" cy="36" rx="13" ry="4.5" fill="#C7B29C" /><text x="98" y="39" fontSize="7" textAnchor="middle" fill="#451F2B" style={{ fontFamily: "var(--serif)" }}>₹</text></g>)}
      {id === "students" && (<g className="acc acc-float"><path d="M82 44 l16 -6 16 6 -16 6 z" fill="#161219" /><path d="M88 47 v8 c6 4 14 4 20 0 v-8" fill="none" stroke="#161219" strokeWidth="2" /><path d="M114 44 v10" stroke="#9B6471" strokeWidth="2" /></g>)}
      {id === "mentors" && (<g className="acc acc-pulse"><path d="M80 24 h34 a6 6 0 0 1 6 6 v16 a6 6 0 0 1 -6 6 h-18 l-8 8 v-8 h-8 a6 6 0 0 1 -6 -6 v-16 a6 6 0 0 1 6 -6z" fill="#F2F5D8" stroke="#6C2933" strokeWidth="1.5" /><circle cx="92" cy="38" r="2.2" fill="#6C2933" /><circle cx="100" cy="38" r="2.2" fill="#6C2933" /><circle cx="108" cy="38" r="2.2" fill="#6C2933" /></g>)}
      {id === "innovators" && (<g className="acc acc-spin" style={{ transformOrigin: "98px 42px" }}><circle cx="98" cy="42" r="11" fill="none" stroke="#6C2933" strokeWidth="5" strokeDasharray="5 3.4" /><circle cx="98" cy="42" r="6" fill="#F2F5D8" stroke="#6C2933" strokeWidth="1.5" /></g>)}
      {id === "leaders" && (<g className="acc acc-float"><rect x="86" y="26" width="10" height="28" fill="#161219" /><rect x="98" y="34" width="14" height="20" fill="#451F2B" /><g fill="#E5D7C5"><rect x="88.5" y="30" width="2.5" height="3" /><rect x="88.5" y="37" width="2.5" height="3" /><rect x="101" y="38" width="2.5" height="3" /><rect x="106" y="38" width="2.5" height="3" /></g></g>)}
      {id === "collaborators" && (<g className="acc acc-float"><circle cx="90" cy="42" r="10" fill="none" stroke="#6C2933" strokeWidth="2.5" /><circle cx="104" cy="42" r="10" fill="none" stroke="#9B6471" strokeWidth="2.5" /></g>)}
    </svg>
  );
}

export default function Ecosystem() {
  const [active, setActive] = useState(0);
  const cur = ECOSYSTEM[active];
  return (
    <div className="eco">
      <svg className="eco-links" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden>
        <path d="M30 150 C 200 20, 350 20, 500 100 S 800 180, 970 50" fill="none" stroke="#6C2933" strokeWidth="1.2" strokeDasharray="3 8" />
      </svg>
      <ul className="eco-row">
        {ECOSYSTEM.map((e, i) => (
          <li key={e.id} className={`eco-item ${i === active ? "on" : ""}`} style={{ "--i": i } as React.CSSProperties}>
            <button onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)} aria-label={`${e.name}: ${e.text}`}>
              <Figure id={e.id} color={BODY[i % BODY.length]} />
              <span className="eco-name">{e.name}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="eco-cap" aria-live="polite">
        <span className="lbl">0{active + 1} / 07</span>
        <span className="eco-cap-t" key={active}>{cur.name} — {cur.text}</span>
      </p>
    </div>
  );
}
