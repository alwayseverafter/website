/** Petals are plain elements driven by the Web Animations API and removed on finish. */
const MAX = 14;

function petal(host: HTMLElement, left: number, top: number, size: number): HTMLElement {
  const el = document.createElement("i");
  Object.assign(el.style, {
    left: `${left}%`, top: `${top}%`, width: `${size}px`, height: `${size * 1.4}px`,
  });
  host.append(el);
  return el;
}

function run(el: HTMLElement, frames: Keyframe[], duration: number, delay = 0): void {
  el.animate(frames, { duration, delay, easing: "ease-out", fill: "both" })
    .finished.catch(() => undefined)
    .finally(() => el.remove());
}

/** The handful thrown when the invitation opens. */
export function burst(host: HTMLElement): void {
  for (let i = 0; i < 16; i++) {
    const x = (Math.random() - 0.5) * 340;
    const y = 120 + Math.random() * 260;
    run(petal(host, 45 + Math.random() * 10, 46 + Math.random() * 8, 10), [
      { opacity: 1, transform: "none" },
      { opacity: 0, transform: `translate(${x}px, ${y}px) rotate(${x}deg)` },
    ], 1700, Math.random() * 220);
  }
}

/** One petal drifting the height of the screen. */
export function drift(host: HTMLElement): void {
  if (host.childElementCount >= MAX) return;
  const sway = (Math.random() - 0.5) * 160;
  const spin = Math.random() * 360;
  const fall = window.innerHeight + 40;
  run(petal(host, Math.random() * 100, -4, 8 + Math.random() * 7), [
    { opacity: 0, transform: `rotate(${spin}deg)` },
    { opacity: 0.8, transform: `translate(${sway * 0.3}px, ${fall * 0.15}px) rotate(${spin + 60}deg)`, offset: 0.15 },
    { opacity: 0.8, transform: `translate(${sway}px, ${fall * 0.85}px) rotate(${spin + 300}deg)`, offset: 0.85 },
    { opacity: 0, transform: `translate(${sway * 0.8}px, ${fall}px) rotate(${spin + 360}deg)` },
  ], 3800 + Math.random() * 2400);
}
