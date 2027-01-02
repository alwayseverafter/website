"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { Part } from "./sections";
import styles from "./scratchDate.module.css";

type Shape = "round" | "heart" | "square";
type Stamp = { x: number; y: number; turn: number; size: number; brush: number };
type Bit = { x: number; y: number; vx: number; vy: number; w: number; h: number; turn: number; spin: number; flip: number; age: number; life: number; color: string };

/** Brush radius and grid cell, as a share of the field's width. */
const BRUSH = 0.16;
const CELL = 1 / 14;
const ENOUGH = 0.5;

const random = (from: number, to: number) => from + Math.random() * (to - from);
const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Outline in a box 100 high and `wide` wide. */
function outline(shape: Shape, wide: number): string {
  if (shape === "round") return "M50 1a49 49 0 1 1 0 98a49 49 0 1 1 0-98Z";
  if (shape === "heart") return "M50 95C31 78 2 59 2 33C2 17 14 6 28 6C38 6 46 12 50 20C54 12 62 6 72 6C86 6 98 17 98 33C98 59 69 78 50 95Z";
  return `M5 1H${wide - 5}a4 4 0 0 1 4 4V95a4 4 0 0 1-4 4H5a4 4 0 0 1-4-4V5a4 4 0 0 1 4-4Z`;
}

/** Resolves a CSS variable to a colour that canvas understands. */
function cssColor(el: HTMLElement, name: string): string {
  el.style.color = `var(${name})`;
  const color = getComputedStyle(el).color;
  el.style.color = "";
  return color;
}

/** Ragged discs with a soft edge, so a stroke never looks like a round pen. */
function makeBrushes(): HTMLCanvasElement[] {
  return [0, 1, 2].map(() => {
    const size = 72;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext("2d")!;
    const image = ctx.createImageData(size, size);
    const [p, q] = [random(0, 6), random(0, 6)];
    for (let i = 0; i < size * size; i++) {
      const x = ((i % size) / size) * 2 - 1;
      const y = (Math.floor(i / size) / size) * 2 - 1;
      const angle = Math.atan2(y, x);
      const edge = 0.8 + 0.07 * Math.sin(3 * angle + p) + 0.05 * Math.sin(8 * angle + q) + random(-0.09, 0.06);
      const alpha = Math.min(1, Math.max(0, (edge - Math.hypot(x, y)) / 0.16));
      image.data[i * 4 + 3] = 255 * alpha * (Math.random() < 0.08 ? 0.35 : 1);
    }
    ctx.putImageData(image, 0, 0);
    return canvas;
  });
}

/** One foil field. Strokes are kept relative to its width and survive a resize. */
class Foil {
  private stamps: Stamp[] = [];
  private cells: { x: number; y: number; gone: boolean }[] = [];
  private path: Path2D;

  constructor(readonly canvas: HTMLCanvasElement, shape: Shape, private wide: number, private brushes: HTMLCanvasElement[]) {
    this.path = new Path2D(outline(shape, wide));
    const ctx = canvas.getContext("2d")!;
    for (let y = CELL / 2; y < 100 / wide; y += CELL) {
      for (let x = CELL / 2; x < 1; x += CELL) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        if (ctx.isPointInPath(this.path, x * wide, y * wide)) this.cells.push({ x, y, gone: false });
      }
    }
  }

  get share() { return this.cells.filter((c) => c.gone).length / this.cells.length; }

  /** Paints only when the pixel size has changed. */
  fit() {
    const { canvas } = this;
    const ratio = Math.min(3, window.devicePixelRatio || 1);
    const w = Math.round(canvas.clientWidth * ratio);
    const h = Math.round(canvas.clientHeight * ratio);
    if (!w || !h || (canvas.width === w && canvas.height === h)) return;
    canvas.width = w;
    canvas.height = h;
    this.paint(w, h, ratio);
    for (const s of this.stamps) this.press(s);
  }

  private paint(w: number, h: number, ratio: number) {
    const ctx = this.canvas.getContext("2d")!;
    const [a, b, c] = ["--a", "--b", "--c"].map((n) => cssColor(this.canvas, n)) as [string, string, string];
    const sheen = ctx.createLinearGradient(0, 0, w, h);
    ([[0, a], [0.2, b], [0.36, a], [0.56, c], [0.74, a], [0.86, b], [1, c]] as const).forEach(([at, color]) => sheen.addColorStop(at, color));
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, w, h);

    /* A fine pressed wave, each dark line with a light one below it. */
    const gap = 5 * ratio;
    ctx.lineWidth = 0.7 * ratio;
    for (let y = -gap; y < h + gap; y += gap) {
      for (const [shift, color] of [[0, c], [0.8 * ratio, b]] as const) {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 2 * ratio) ctx.lineTo(x, y + shift + Math.sin((x / ratio) * 0.24 + (y / gap) * 1.3) * 1.7 * ratio);
        ctx.globalAlpha = 0.34;
        ctx.strokeStyle = color;
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;

    const image = ctx.getImageData(0, 0, w, h);
    for (let y = 0; y < h; y++) {
      const streak = random(-4, 4);
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        const grain = streak + random(-13, 13) + (Math.random() < 0.012 ? 34 : 0);
        for (let k = i; k < i + 3; k++) image.data[k] = image.data[k]! + grain;
      }
    }
    ctx.putImageData(image, 0, 0);

    /* Cut to shape, a little inside the printed field, with a lit and a shaded rim. */
    const scale = w / this.wide;
    ctx.setTransform(scale * 0.95, 0, 0, scale * 0.95, w * 0.025, h * 0.025);
    ctx.globalCompositeOperation = "destination-in";
    ctx.fill(this.path);
    ctx.globalCompositeOperation = "source-atop";
    const rim = ctx.createLinearGradient(0, 0, this.wide, 100);
    rim.addColorStop(0, "rgb(255 255 255 / 0.65)");
    rim.addColorStop(0.5, "rgb(255 255 255 / 0)");
    rim.addColorStop(1, "rgb(0 0 0 / 0.38)");
    ctx.strokeStyle = rim;
    ctx.lineWidth = 2.6;
    ctx.stroke(this.path);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = "destination-out";
  }

  private press({ x, y, turn, size, brush }: Stamp) {
    const ctx = this.canvas.getContext("2d")!;
    const w = this.canvas.width;
    const r = BRUSH * w * size;
    ctx.setTransform(Math.cos(turn), Math.sin(turn), -Math.sin(turn), Math.cos(turn), x * w, y * w);
    ctx.drawImage(this.brushes[brush]!, -r, -r, 2 * r, 2 * r);
  }

  /** Rubs from one point to the next, in shares of the width. True if it touched foil. */
  rub(x0: number, y0: number, x1: number, y1: number): boolean {
    const steps = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / (BRUSH * 0.28)));
    let hit = false;
    for (let i = 1; i <= steps; i++) {
      const x = x0 + ((x1 - x0) * i) / steps;
      const y = y0 + ((y1 - y0) * i) / steps;
      if (x < -BRUSH || x > 1 + BRUSH || y < -BRUSH || y > 100 / this.wide + BRUSH) continue;
      const stamp = { x, y, turn: random(0, 6.28), size: random(0.86, 1.12), brush: Math.floor(random(0, 3)) };
      this.stamps.push(stamp);
      this.press(stamp);
      for (const cell of this.cells) {
        if (!cell.gone && Math.hypot(cell.x - x, cell.y - y) < BRUSH * 0.8) cell.gone = hit = true;
      }
    }
    return hit;
  }
}

/** Falling crumbs and the closing flurry. Runs only while something is in the air. */
class Flurry {
  private bits: Bit[] = [];
  private raf = 0;
  private last = 0;
  constructor(private canvas: HTMLCanvasElement) {}

  /** `clientX` and `clientY` are in the window. */
  add(clientX: number, clientY: number, count: number, make: () => Omit<Bit, "x" | "y" | "turn" | "age">) {
    const box = this.canvas.getBoundingClientRect();
    for (let i = 0; i < count; i++) {
      this.bits.push({ ...make(), x: clientX - box.left + random(-7, 7), y: clientY - box.top + random(-5, 7), turn: random(0, 6), age: 0 });
    }
    if (this.raf) return;
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    this.canvas.width = Math.round(box.width * ratio);
    this.canvas.height = Math.round(box.height * ratio);
    this.last = performance.now();
    this.raf = requestAnimationFrame((now) => this.step(now, ratio));
  }

  private step(now: number, ratio: number) {
    const t = Math.min(0.034, Math.max(0, now - this.last) / 1000);
    this.last = now;
    const ctx = this.canvas.getContext("2d")!;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.bits = this.bits.filter((b) => (b.age += t) < b.life);
    for (const b of this.bits) {
      b.vy += 420 * t;
      b.vx *= 1 - 1.6 * t;
      b.vy *= 1 - 1.9 * t;
      b.x += b.vx * t;
      b.y += b.vy * t;
      b.turn += b.spin * t;
      ctx.setTransform(ratio, 0, 0, ratio, b.x * ratio, b.y * ratio);
      ctx.rotate(b.turn);
      ctx.scale(1, b.flip ? Math.cos(b.age * b.flip) : 1);
      ctx.globalAlpha = Math.min(1, (1 - b.age / b.life) * 2.5);
      ctx.fillStyle = b.color;
      ctx.beginPath();
      ctx.moveTo(-b.w / 2, -b.h / 2);
      ctx.lineTo(b.w / 2, -b.h * 0.36);
      ctx.lineTo(b.w * 0.4, b.h / 2);
      ctx.lineTo(-b.w * 0.42, b.h * 0.42);
      ctx.fill();
    }
    this.raf = this.bits.length ? requestAnimationFrame((next) => this.step(next, ratio)) : 0;
  }

  stop() { cancelAnimationFrame(this.raf); this.raf = 0; this.bits = []; }
}

/**
 * Three foil fields to rub off: day, month, year.
 * A page can set --foil-a (base), --foil-b (light), --foil-c (dark), --foil-bit (fourth
 * confetti colour), --field (ground under the foil), --date (its text) and --char
 * (average letter width of the display font in em, for long months).
 */
export function ScratchDate({ title, hint, parts, children, shape = "round" }: {
  title: string; hint: string; parts: [day: string, month: string, year: string];
  /** Shown once all three are uncovered. */
  children?: ReactNode;
  shape?: Shape;
}) {
  const row = useRef<HTMLDivElement>(null);
  const air = useRef<HTMLCanvasElement>(null);
  const foils = useRef<Foil[]>([]);
  const flurry = useRef<Flurry | null>(null);
  const colors = useRef<string[]>([]);
  const from = useRef<{ id: number; x: number; y: number } | null>(null);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState([false, false, false]);
  const done = open.every(Boolean);

  useEffect(() => {
    const el = row.current;
    if (!el || !air.current) return;
    const brushes = makeBrushes();
    const made = [...el.querySelectorAll("canvas")].map((c, i) => new Foil(c, shape, wideOf(shape, i), brushes));
    foils.current = made;
    const flying = new Flurry(air.current);
    flurry.current = flying;
    colors.current = ["--a", "--b", "--c", "--bit"].map((n) => cssColor(el, n));
    const fit = () => { for (const f of made) f.fit(); setReady(true); };
    const watch = new ResizeObserver(fit);
    watch.observe(el);
    window.addEventListener("resize", fit);
    return () => {
      watch.disconnect();
      window.removeEventListener("resize", fit);
      flying.stop();
    };
  }, [shape]);

  useEffect(() => {
    if (!done || calm()) return;
    for (const { canvas } of foils.current) {
      const box = canvas.getBoundingClientRect();
      flurry.current?.add(box.left + box.width / 2, box.top + box.height / 2, 13, () => ({
        vx: random(-170, 170), vy: random(-330, -120), w: random(5, 10), h: random(4, 7), spin: random(-4, 4), flip: random(5, 11),
        life: random(1.4, 2.1), color: colors.current[Math.floor(random(0, 4))]!,
      }));
    }
  }, [done]);

  const rub = (x0: number, y0: number, x1: number, y1: number) => {
    foils.current.forEach((foil, i) => {
      if (open[i]) return;
      const box = foil.canvas.getBoundingClientRect();
      const at = (x: number, y: number) => [(x - box.left) / box.width, (y - box.top) / box.width] as const;
      if (!foil.rub(...at(x0, y0), ...at(x1, y1))) return;
      if (!calm()) {
        flurry.current?.add(x1, y1, 2, () => ({
          vx: random(-45, 45) + (x1 - x0) * 2, vy: random(-50, 20), w: random(1.5, 4.5), h: random(1, 2.6), spin: random(-9, 9), flip: 0,
          life: random(0.5, 1), color: colors.current[Math.floor(random(0, 3))]!,
        }));
      }
      if (foil.share >= ENOUGH) setOpen((now) => now.map((o, k) => o || k === i));
    });
  };

  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (done || from.current || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    from.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
    rub(e.clientX, e.clientY, e.clientX, e.clientY);
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const last = from.current;
    if (last?.id !== e.pointerId) return;
    const between = e.nativeEvent.getCoalescedEvents?.() ?? [];
    for (const p of between.length ? between : [e.nativeEvent]) {
      rub(last.x, last.y, p.clientX, p.clientY);
      last.x = p.clientX;
      last.y = p.clientY;
    }
  };
  const up = (e: PointerEvent) => { if (from.current?.id === e.pointerId) from.current = null; };

  return (
    <Part name="scratch">
      <h2>{title}</h2>
      <p>{hint}</p>
      <div className={styles.ticket} data-shape={shape} data-ready={ready}>
        <div ref={row} className={styles.row} tabIndex={-1} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onLostPointerCapture={up}>
          <p className={styles.spoken}>{parts.join(" ")}</p>
          {parts.map((part, i) => (
            <div key={i} className={styles.field} data-open={open[i]} aria-hidden="true"
              style={{ "--wide": wideOf(shape, i), "--letters": Math.max(2.4, part.length) } as CSSProperties}>
              <svg viewBox={`0 0 ${wideOf(shape, i)} 100`}><path d={outline(shape, wideOf(shape, i))} /></svg>
              <span>{part}</span>
              <canvas />
            </div>
          ))}
        </div>
        <div className={styles.after} data-done={done}>
          <button type="button" className={styles.skip} onClick={() => {
            setOpen([true, true, true]);
            row.current?.focus({ preventScroll: true });
          }}>Ohne Rubbeln anzeigen</button>
          {children ? <div className={styles.result}>{children}</div> : null}
        </div>
        <canvas ref={air} className={styles.air} aria-hidden="true" />
      </div>
    </Part>
  );
}

/** The month gets a wider field. Round and heart fields keep their proportions and simply grow. */
function wideOf(shape: Shape, index: number): number {
  return shape === "square" && index === 1 ? 130 : 100;
}
