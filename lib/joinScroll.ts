/** id of the first bookable block: Day 01, right after the LUNCH break */
export const JOIN_TARGET = "after-lunch";

let cancel: (() => void) | null = null;

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/**
 * Glides down the page (slowly enough for the events to be seen on the way) and stops at the
 * Day 01 after-lunch events. Returns false if the target isn't on this page.
 * Any wheel / touch / key input hands control straight back to the user.
 */
export function scrollToJoin(): boolean {
  const el = document.getElementById(JOIN_TARGET);
  if (!el) return false;
  cancel?.();

  const offset = window.innerWidth < 861 ? 176 : 130; // nav + floating day tabs
  const targetY = () => Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset);
  const from = window.scrollY;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo({ top: targetY(), behavior: "instant" as ScrollBehavior });
    return true;
  }
  const dist = Math.abs(targetY() - from);
  const dur = Math.min(3200, Math.max(1100, dist * 0.6));
  const t0 = performance.now();
  let raf = 0;

  const stop = () => {
    cancelAnimationFrame(raf);
    (["wheel", "touchstart", "keydown", "pointerdown"] as const).forEach((e) => window.removeEventListener(e, stop));
    cancel = null;
  };
  const tick = (now: number) => {
    const p = Math.min(1, (now - t0) / dur);
    window.scrollTo({ top: from + (targetY() - from) * ease(p), behavior: "instant" as ScrollBehavior });
    if (p < 1) raf = requestAnimationFrame(tick);
    else stop();
  };
  (["wheel", "touchstart", "keydown", "pointerdown"] as const).forEach((e) => window.addEventListener(e, stop, { passive: true }));
  cancel = stop;
  raf = requestAnimationFrame(tick);
  return true;
}
