import Link from "next/link";

/** E-SUMMIT '26 mark: nested diamond (syndicate glyph) + serif monogram + wordmark. */
export default function Logo() {
  return (
    <Link href="/" className="logo" aria-label="E-SUMMIT '26 — home">
      <svg className="logo-mark" viewBox="0 0 44 44" aria-hidden>
        <defs>
          <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#EEEAEE" />
            <stop offset="1" stopColor="#C7B29C" />
          </linearGradient>
        </defs>
        <path className="lm-outer" d="M22 2 L42 22 L22 42 L2 22 Z" fill="none" stroke="url(#lg)" strokeWidth="1.4" />
        <path className="lm-inner" d="M22 8.5 L35.5 22 L22 35.5 L8.5 22 Z" fill="rgba(108,41,51,0.55)" stroke="#C7B29C" strokeOpacity="0.55" strokeWidth="0.8" />
        <circle cx="22" cy="2" r="1.6" fill="#f2f5d8" />
        <text x="22" y="28.2" textAnchor="middle" fontSize="19" fontWeight="700" fill="#EEEAEE" style={{ fontFamily: "var(--serif)" }}>E</text>
      </svg>
      <span className="logo-type">
        <span className="logo-name">E<i>·</i>SUMMIT</span>
        <span className="logo-year">&apos;26</span>
      </span>
    </Link>
  );
}
