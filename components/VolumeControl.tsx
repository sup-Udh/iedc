"use client";

type Props = {
  volume: number; // 0..1
  muted: boolean;
  onVolume: (v: number) => void;
  onMuted: (m: boolean) => void;
};

const STEPS = 5;

export default function VolumeControl({ volume, muted, onVolume, onMuted }: Props) {
  const level = muted ? 0 : Math.round(volume * STEPS);
  const step = (d: number) => {
    if (muted && d > 0) { onMuted(false); return; } // unmute at the remembered volume
    const next = Math.min(STEPS, Math.max(0, level + d));
    if (next === 0) {
      onMuted(true);
    } else {
      onMuted(false);
      onVolume(next / STEPS);
    }
  };
  return (
    <div className="vol glass" role="group" aria-label="Video volume">
      <button className="vol-btn" onClick={() => step(-1)} aria-label="Volume down" disabled={level === 0}>−</button>
      <button className="vol-btn vol-icon" onClick={() => onMuted(!muted)} aria-label={muted ? "Unmute" : "Mute"} aria-pressed={!muted}>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4z" fill="currentColor" stroke="none" />
          {muted || level === 0 ? (
            <path d="M16 9l5 6M21 9l-5 6" />
          ) : (
            <>
              <path d="M15.5 9.5a3.5 3.5 0 010 5" />
              {level >= 3 && <path d="M18 7a7 7 0 010 10" />}
            </>
          )}
        </svg>
      </button>
      <div className="vol-bars" aria-hidden>
        {Array.from({ length: STEPS }, (_, i) => (
          <i key={i} className={i < level ? "on" : ""} style={{ height: 5 + i * 2.5 }} onClick={() => { onMuted(false); onVolume((i + 1) / STEPS); }} />
        ))}
      </div>
      <button className="vol-btn" onClick={() => step(1)} aria-label="Volume up" disabled={level === STEPS}>+</button>
    </div>
  );
}
