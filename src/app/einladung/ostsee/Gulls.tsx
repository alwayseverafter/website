"use client";

import { useEffect, useRef } from "react";
import styles from "./theme.module.css";

/* Each gull is a small 3D model flown along a smooth path in space, so turns,
   banking, distance and the shape of the wings all follow from the flight.
   Lengths of the bird are in wingspans, the world is in percent of the stage width. */
type V = [number, number, number];
const add = (a: V, b: V, k = 1): V => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const dot = (a: V, b: V) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const unit = (a: V): V => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const cross = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const mix = (a: V, b: V, t: number): V => add(a, add(b, a, -1), t);
const clamp = (x: number) => Math.min(1, Math.max(0, x));
const ease = (x: number) => { const t = clamp(x); return t * t * (3 - 2 * t); };
const between = (a: number, b: number) => a + Math.random() * (b - a);
const css = (c: V) => `rgb(${c.map(Math.round).join()})`;

/** Where the canvas starts on the stage, and the horizon, in percent of its height. */
const TOP = 40, HORIZON = 50.3, TALL = 16 / 9;
const SPAN = 10, SPEED = 13, DEPTH = 36;
/** Roof, chimney and bushes: what flies lower passes behind them. */
const HOUSE = [[-20, 49], [5, 48.5], [9, 49], [12, 47.8], [13.5, 46.6], [16.8, 46.8], [16.8, 45.4], [20.1, 45.4], [20.1, 47], [27.6, 47], [29, 48], [33, 50.3], [36.8, 54.3], [36.8, 70], [-20, 70]] as const;
/** Ways through the free sky below the names: x and y in percent of the stage, then the distance. */
const WAYS: V[][] = [
  /* in from the right, a wide turn over the water, away to the horizon */
  [[132, 51, 1], [112, 50.5, 1], [92, 50.5, 1.02], [72, 50, 1.12], [55, 49, 1.4], [50, 48, 1.95], [58, 47.5, 2.6], [70, 47.8, 3.1], [80, 48.3, 3.7], [86, 48.7, 4.3], [91, 49, 4.9]],
  /* far out along the coast, behind the house */
  [[122, 47.6, 2.1], [108, 47.4, 2.1], [94, 48, 1.8], [78, 48.3, 1.75], [62, 47.7, 2.15], [46, 47.9, 2.6], [30, 48.5, 2.6], [18, 49, 2.5], [10, 49.5, 2.5]],
  /* from the distance towards us and out to the right */
  [[53, 49, 5], [55, 48.8, 4.3], [57, 48.5, 3.6], [57, 48, 2.9], [58, 48, 2.4], [63, 48.5, 1.7], [75, 49.5, 1.25], [93, 50, 1.05], [113, 49.5, 1], [134, 48.5, 1]],
];

type Gull = {
  path: V[]; u: number; wait: number; age: number; seed: number; rate: number;
  /** Wing beats done in this burst, and how many it has. While gliding `rest` runs down. */
  beat: number; beats: number; rest: number; bank: V;
};

function gull(way: V[], wait: number): Gull {
  const lift = between(-0.4, 0.4), far = between(0.95, 1.15);
  const path = way.map(([x, y, d]): V => {
    const z = d * far;
    return [(x + between(-2, 2) - 50) * z, (HORIZON - y - lift) * TALL * z, z * DEPTH];
  });
  return { path, wait, u: 0, age: 0, seed: between(0, 99), rate: between(2.5, 3), beat: 0, beats: 0, rest: between(0.8, 2.6), bank: [0, 0, 0] };
}

/** Uniform cubic B-spline: its curvature is continuous, so a bird rolls into a turn gently. */
function along(path: V[], u: number) {
  const i = Math.min(Math.floor(u), path.length - 4), t = u - i, s = 1 - t;
  const sum = (w: number[]) => w.reduce<V>((a, k, n) => add(a, path[i + n] ?? [0, 0, 0], k), [0, 0, 0]);
  return {
    at: sum([s ** 3 / 6, (3 * t ** 3 - 6 * t * t + 4) / 6, (3 * s ** 3 - 6 * s * s + 4) / 6, t ** 3 / 6]),
    way: sum([-s * s / 2, (3 * t * t - 4 * t) / 2, (4 * s - 3 * s * s) / 2, t * t / 2]),
    bend: sum([s, 3 * t - 2, 1 - 3 * t, t]),
  };
}

/** Moves a bird on. False once it has left. */
function fly(g: Gull, dt: number) {
  if ((g.wait -= dt) > 0) return true;
  g.age += dt;
  if (g.beats) {
    g.beat += dt * g.rate;
    if (g.beat >= g.beats) { g.beats = g.beat = 0; g.rest = between(1.8, 4.6); g.rate = between(2.5, 3); }
  } else if ((g.rest -= dt) < 0) g.beats = Math.round(between(2.6, 6.4));
  const { way, bend } = along(g.path, g.u), speed = Math.hypot(...way);
  const turn = add(bend, way, -dot(bend, way) / speed ** 2);
  const lean: V = [turn[0] * 15 / speed ** 2, 0, turn[2] * 15 / speed ** 2];
  const most = Math.min(1, 0.9 / (Math.hypot(...lean) || 1));
  g.bank = mix(g.bank, [lean[0] * most, 0, lean[2] * most], 1 - Math.exp(-dt / 0.4));
  g.u += dt * SPEED * (1 + 0.06 * Math.sin(g.age * 0.7 + g.seed)) / speed;
  return g.u < g.path.length - 3;
}

/** Height of the wing in a beat, 1 to -1 and back. The way down is the quicker one. */
const DOWN = 0.43;
function stroke(beat: number) {
  const c = beat - Math.floor(beat);
  return Math.cos(Math.PI * (c < DOWN ? c / DOWN : 1 + (c - DOWN) / (1 - DOWN)));
}

const SKY: V = [250, 236, 212], INK: V = [92, 102, 116], WHITE: V = [255, 254, 251], BELLY: V = [205, 210, 218];
const BACK: V = [163, 173, 188], LINING: V = [226, 228, 232], FEATHER: V = [190, 197, 208], TIP: V = [62, 65, 74], BILL: V = [190, 88, 58];
const STRIPS = 14;
/** Half width of head, body and tail along the axis, and how high the axis runs. */
const BODY = [[0.2, 0.012, 0.012], [0.185, 0.026, 0.014], [0.165, 0.032, 0.014], [0.14, 0.032, 0.01], [0.11, 0.035, 0.004], [0.07, 0.043, -0.003], [0.03, 0.048, -0.006], [-0.01, 0.046, -0.005], [-0.05, 0.039, -0.002], [-0.09, 0.031, 0.002], [-0.125, 0.025, 0.005], [-0.15, 0.02, 0.006]] as const;

/** `px` is the size of one percent of the stage. */
function draw(ctx: CanvasRenderingContext2D, g: Gull, px: number) {
  if (g.wait > 0) return;
  const { at, way } = along(g.path, g.u), d = at[2] / DEPTH, k = SPAN / d * px;
  const haze = clamp((d - 1) * 0.16), tint = (c: V) => css(mix(c, SKY, haze));
  /* Beats swell from the glide and fade into it again. */
  const power = g.beats ? ease(g.beat / 0.7) * ease((g.beats - g.beat) / 0.9) : 0;
  const beat = g.beat + 0.72, calm = Math.sin(g.age * 1.3 + g.seed) * 0.03 + Math.sin(g.age * 2.9 + g.seed * 2) * 0.015;
  const rising = clamp(-Math.sin(2 * Math.PI * (beat - 0.06)) * 1.1) * power;

  const ahead = unit(add(unit(way), [0, 1, 0], 0.06));
  const wobble = Math.sin(g.age * 0.9 + g.seed * 3) * 0.05;
  const level = unit(cross(ahead, [0, 1, 0]));
  const side = unit(cross(ahead, add(add([0, 1, 0], g.bank), level, wobble))), up = cross(side, ahead);
  /* We look up at them a little. */
  const tilt = 0.17, cos = Math.cos(tilt), sin = Math.sin(tilt);
  const view = (v: V): V => [v[0], v[1] * cos - v[2] * sin, v[2] * cos + v[1] * sin];
  const [F, S, U] = [view(ahead), view(side), view(up)];
  const x0 = (50 + at[0] / d) * px, y0 = ((HORIZON - TOP) * TALL - at[1] / d) * px;
  const bob = -0.035 * power * stroke(beat - 0.08);
  const spot = (x: number, y: number, z: number): V => {
    const p = add(add(add([0, 0, 0], F, x), S, y), U, z + bob);
    return [x0 + p[0] * k, y0 - p[1] * k, p[2]];
  };
  const shape = (points: V[], fill: string, line?: number) => {
    ctx.beginPath();
    points.forEach((p) => ctx.lineTo(p[0], p[1]));
    ctx.closePath();
    ctx.fillStyle = ctx.strokeStyle = fill;
    ctx.fill();
    if (line) { ctx.lineWidth = line; ctx.stroke(); }
  };
  /* Only far birds fade, the others leave past the edge. */
  ctx.globalAlpha = d < 2 ? 1 : ease(g.u / 0.6) * ease((g.path.length - 3 - g.u) / 0.9);
  ctx.lineJoin = ctx.lineCap = "round";

  const wing = (hand: 1 | -1) => {
    const inner = 0.2 + calm + power * (0.5 * stroke(beat) - 0.1);
    const outer = -0.13 + calm * 2 + power * (0.62 * stroke(beat - 0.13) + 0.04);
    let x = 0.075, y = 0.025, z = 0.014;
    const rows: { s: number; front: V; mid: V; back: V; seen: boolean; lit: number }[] = [];
    for (let i = 0; i <= STRIPS; i++) {
      const s = i / STRIPS, a = inner + (outer - inner) * ease((s - 0.15) / 0.55);
      const sweep = 0.3 - 0.85 * ease((s - 0.25) / 0.5) - 0.35 * s ** 4 + rising * (s < 0.42 ? 0.25 : -0.55);
      const chord = 0.135 * (1 - s ** 2.8) + 0.004;
      const twist = 0.07 + power * s * 0.35 * Math.sin(2 * Math.PI * (beat - 0.06)) * -1;
      const n: V = [0, -Math.sin(a) * hand, Math.cos(a)];
      const back = (q: number) => spot(x - chord * q * Math.cos(twist), y * hand - n[1] * chord * q * Math.sin(twist), z - n[2] * chord * q * Math.sin(twist));
      const normal = add(add([0, 0, 0], S, n[1]), U, n[2]);
      rows.push({ s, front: back(0), mid: back(0.62), back: back(1), seen: normal[2] < 0, lit: normal[1] });
      const step = 0.5 / STRIPS;
      x += Math.sin(sweep) * step; y += Math.cos(sweep) * Math.cos(a) * step; z += Math.cos(sweep) * Math.sin(a) * step;
    }
    const edge = [...rows.map((r) => r.front), ...rows.map((r) => r.back).reverse()];
    shape(edge, tint(mix(INK, WHITE, 0.25)), Math.max(0.5, k * 0.012));
    rows.slice(1).forEach((b, i) => {
      const a = rows[i];
      if (!a) return;
      const black = ease((b.s - 0.7) / 0.14), shade = clamp(0.25 - b.lit * (b.seen ? 0.25 : -0.25));
      const coat = mix(b.seen ? BACK : LINING, INK, shade * 0.5), rim = mix(b.seen ? WHITE : FEATHER, INK, shade * 0.4);
      shape([a.front, b.front, b.mid, a.mid], tint(mix(coat, TIP, black)), 0.4);
      shape([a.mid, b.mid, b.back, a.back], tint(mix(rim, TIP, black * 0.92)), 0.4);
    });
  };

  const trunk = () => {
    const tail = [spot(-0.1, 0.024, 0.006), spot(-0.22, 0.036, 0.004), spot(-0.23, 0, 0.006), spot(-0.22, -0.036, 0.004), spot(-0.1, -0.024, 0.006)];
    const round = (grow: number, rise: number, fill: V) => {
      ctx.fillStyle = tint(fill);
      ctx.beginPath();
      for (let i = 0; i < (BODY.length - 1) * 3; i++) {
        const a = BODY[Math.floor(i / 3)], b = BODY[Math.floor(i / 3) + 1], t = i % 3 / 3;
        if (!a || !b) continue;
        const p = spot(a[0] + (b[0] - a[0]) * t, 0, a[2] + (b[2] - a[2]) * t), r = Math.max(0.2, (a[1] + (b[1] - a[1]) * t) * grow * k);
        ctx.moveTo(p[0] + r, p[1] - rise * r);
        ctx.arc(p[0], p[1] - rise * r, r, 0, 7);
      }
      ctx.fill();
    };
    const [from, to] = [spot(0.19, 0, 0.01), spot(0.245, 0, 0)];
    ctx.strokeStyle = tint(BILL); ctx.lineWidth = k * 0.016;
    ctx.beginPath(); ctx.moveTo(from[0], from[1]); ctx.lineTo(to[0], to[1]); ctx.stroke();
    shape(tail, tint(mix(INK, WHITE, 0.3)), Math.max(0.5, k * 0.012));
    round(1.14, 0, mix(INK, WHITE, 0.25));
    shape(tail, tint(mix(WHITE, BELLY, 0.35)));
    round(1, 0, BELLY);
    round(0.78, 0.26, WHITE);
    if (k > 24) {
      const near = S[2] < 0 ? 1 : -1, eye = spot(0.178, 0.026 * near, 0.022);
      ctx.fillStyle = tint(TIP);
      ctx.beginPath(); ctx.arc(eye[0], eye[1], k * 0.006, 0, 7); ctx.fill();
    }
  };

  /* The far wing first, then the body, then the near wing. */
  const near = S[2] < 0 ? 1 : -1;
  wing(near === 1 ? -1 : 1);
  trunk();
  wing(near);
  ctx.globalAlpha = 1;
}

/** One to three gulls at a time, each with its own way and rhythm, and quiet sky in between. */
export function Gulls() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current, ctx = el?.getContext("2d"), theme = el?.closest("[data-open]");
    if (!el || !ctx || !theme || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let flock: Gull[] = [], frame = 0, timer = 0, last = 0, inView = false, lead = -1, px = 1, ratio = 1;

    const gather = () => {
      lead = lead < 0 ? 0 : (lead + (Math.random() < 0.5 ? 1 : 2)) % WAYS.length;
      const first = lead, others = Math.floor(between(first ? 0 : 1, 2.5));
      flock = WAYS.slice(0, others + 1).map((_, n) => gull(WAYS[(first + n) % WAYS.length] ?? [], n * between(2.5, 5)));
      last = 0;
      frame = requestAnimationFrame(tick);
    };
    const tick = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      flock = flock.filter((g) => fly(g, dt));
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, el.width, el.height);
      [...flock].sort((a, b) => along(b.path, b.u).at[2] - along(a.path, a.u).at[2]).forEach((g) => draw(ctx, g, px));
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      HOUSE.forEach(([x, y]) => ctx.lineTo(x * px, (y - TOP) * TALL * px));
      ctx.fill();
      ctx.globalCompositeOperation = "source-over";
      if (flock.length) frame = requestAnimationFrame(tick);
      else timer = window.setTimeout(gather, between(4000, 9000));
    };
    const update = () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      if (!inView || document.hidden || theme.getAttribute("data-open") !== "true") return;
      last = 0;
      if (flock.length) frame = requestAnimationFrame(tick);
      else timer = window.setTimeout(gather, lead < 0 ? 3000 : 2500);
    };

    const size = new ResizeObserver(() => {
      ratio = Math.min(3, devicePixelRatio || 1);
      px = el.clientWidth / 100;
      el.width = Math.round(el.clientWidth * ratio);
      el.height = Math.round(el.clientHeight * ratio);
    });
    const view = new IntersectionObserver(([e]) => { inView = !!e?.isIntersecting; update(); });
    const opened = new MutationObserver(update);
    size.observe(el);
    view.observe(el);
    opened.observe(theme, { attributeFilter: ["data-open"] });
    document.addEventListener("visibilitychange", update);
    return () => {
      size.disconnect(); view.disconnect(); opened.disconnect();
      document.removeEventListener("visibilitychange", update);
      cancelAnimationFrame(frame); clearTimeout(timer);
    };
  }, []);
  return <canvas ref={canvas} className={styles.gulls} aria-hidden="true" />;
}
