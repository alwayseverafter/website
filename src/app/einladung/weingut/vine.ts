/* Geometry for the vine ring: everything is a filled shape of changing width, like a pen or graver line. */
type P = [x: number, y: number];

const at = (pts: P[], i: number): P => pts[i] ?? [0, 0];
const path = (pts: P[]) => `M${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}Z`;

function quad(a: P, c: P, b: P, n: number): P[] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n, u = 1 - t;
    return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]];
  });
}

/** An open line whose width follows `width(t, normal)`. */
function brush(pts: P[], width: (t: number, normal: P) => number) {
  const left: P[] = [], right: P[] = [];
  pts.forEach(([x, y], i) => {
    const a = at(pts, Math.max(0, i - 1)), b = at(pts, Math.min(pts.length - 1, i + 1));
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const n: P = [(b[1] - a[1]) / len, (a[0] - b[0]) / len];
    const w = width(i / (pts.length - 1), n) / 2;
    left.push([x + n[0] * w, y + n[1] * w]);
    right.unshift([x - n[0] * w, y - n[1] * w]);
  });
  return path([...left, ...right]);
}

/** A vine leaf. The stalk ends at 0 0, the tip points up, about 110 long. */
function leaf(tips: [P, P, P, P, P], sinuses: [P, P, P, P]) {
  const keys: P[] = [[2, 3], tips[0], sinuses[0], tips[1], sinuses[1], tips[2], sinuses[2], tips[3], sinuses[3], tips[4], [-2, 3]];
  const teeth = [3, 2, 3, 3, 4, 4, 3, 3, 2, 3];
  const edge: P[] = [];
  for (let k = 0; k < keys.length - 1; k++) {
    const a = at(keys, k), b = at(keys, k + 1), n = teeth[k] ?? 3, toTip = k % 2 === 0;
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const out: P = [-(b[1] - a[1]) / len, (b[0] - a[0]) / len];
    const swell = k === 0 || k === 9 ? 0.3 : 0.13;
    const line = quad(a, [(a[0] + b[0]) / 2 + out[0] * len * swell, (a[1] + b[1]) / 2 + out[1] * len * swell], b, n * 10);
    for (let i = 0; i < n; i++) {
      const from = at(line, i * 10), to = at(line, i * 10 + 10);
      if (toTip ? i === n - 1 : i === 0) { edge.push(...quad(from, [(from[0] + to[0]) / 2 + out[0] * 3, (from[1] + to[1]) / 2 + out[1] * 3], to, 3)); continue; }
      const m = at(line, i * 10 + (toTip ? 8 : 2)), tooth: P = [m[0] + out[0] * 5.5, m[1] + out[1] * 5.5];
      const c = at(line, i * 10 + (toTip ? 3 : 7)), round: P = [c[0] + out[0] * 5, c[1] + out[1] * 5];
      if (toTip) edge.push(...quad(from, round, tooth, 3), to);
      else edge.push(from, ...quad(tooth, round, to, 3));
    }
  }
  const veins: string[] = [], fine: string[] = [];
  tips.forEach((tip, k) => {
    const bend = (k - 2) * 2.5;
    const main = quad([0, 0], [tip[0] * 0.5 + bend, tip[1] * 0.5 - Math.abs(bend)], [tip[0] * 0.95, tip[1] * 0.95], 12);
    veins.push(brush(main, (t) => 4.6 - 3.6 * t));
    const len = Math.hypot(...tip), dir = Math.atan2(tip[1], tip[0]);
    for (const [i, reach] of (k === 2 ? [[3, 0.3], [5, 0.27], [7, 0.2], [9, 0.13]] : [[4, 0.28], [7, 0.2]]) as P[]) for (const side of [-1, 1]) {
      const a = at(main, i), d = dir + side * 0.72, l = len * reach;
      const b: P = [a[0] + Math.cos(d) * l, a[1] + Math.sin(d) * l];
      fine.push(brush(quad(a, [(a[0] + b[0]) / 2 + Math.cos(dir) * -l * 0.1, (a[1] + b[1]) / 2 + Math.sin(dir) * -l * 0.1], b, 5), (t) => 2.5 - 1.6 * t));
    }
  });
  /* Thin towards the light, heavy on the shaded side. */
  const contour = brush([...edge, at(edge, 0)], (_, n) => 2.2 + 3.2 * Math.max(0, -n[0] * 0.6 - n[1] * -0.8));
  const shade = path([[0, 0], ...edge.slice(edge.length / 2), at(edge, 0)]);
  return { edge: path(edge), contour, veins: veins.join(""), fine: fine.join(""), shade };
}

export const LEAVES = [
  leaf([[43, 31], [69, -37], [3, -112], [-64, -41], [-44, 27]], [[38, 0], [30, -51], [-27, -53], [-38, -3]]),
  leaf([[36, 34], [60, -30], [-5, -104], [-70, -30], [-40, 34]], [[40, 4], [24, -42], [-32, -48], [-39, 4]]),
];

/* The ring. Angles run from the bottom (0) to the top (180) on both sides. */
export const RIM = 332;
const SPAN = 173;
const rad = Math.PI / 180;
function onStem(side: number, a: number, r: number): P {
  return [500 + side * r * Math.sin(a * rad), 500 + r * Math.cos(a * rad)];
}
const wave = (a: number, shift: number) => 400 + 9 * Math.sin(a * 0.085 + shift);
const delay = (a: number) => Number((0.35 + (Math.max(0, a) / SPAN) * 2.5).toFixed(2));

export const STEMS = [1, -1].map((side) => {
  const line = (shift: number, swing: number, to: number) => Array.from({ length: 90 }, (_, i) => {
    const a = -7 + ((to + 7) * i) / 89;
    return onStem(side, a, 400 + (wave(a, shift) - 400) * swing);
  });
  return [
    brush(line(side, 1, SPAN), (t) => (10.5 - 7.5 * t + 2.4 * Math.max(0, Math.sin(t * 40)) ** 8) * Math.min(1, 0.15 + t * 10)),
    brush(line(side + 2.6, 1.7, SPAN - 14), (t) => (4.4 - 2.6 * t) * Math.min(1, 0.15 + t * 10)),
  ];
});
/** The pen's way along each stem, for the mask that uncovers it. */
export const SWEEPS = ["M 451 897 A 400 400 0 1 0 500 100", "M 549 897 A 400 400 0 1 1 500 100"];

type Spot = { a: number; out: 1 | -1; size: number; turn: number; kind: number; flat?: number };
const SPOTS: [Spot[], Spot[]] = [
  [
    { a: 17, out: -1, size: 0.72, turn: 62, kind: 1 }, { a: 27, out: 1, size: 1.02, turn: 58, kind: 0 }, { a: 48, out: -1, size: 0.78, turn: 42, kind: 0, flat: 0.8 },
    { a: 60, out: 1, size: 1, turn: 52, kind: 1 }, { a: 76, out: -1, size: 0.7, turn: 40, kind: 0 }, { a: 93, out: 1, size: 0.96, turn: 50, kind: 0, flat: 0.86 }, { a: 106, out: -1, size: 0.72, turn: 40, kind: 1 },
    { a: 122, out: 1, size: 0.84, turn: 46, kind: 1 }, { a: 138, out: -1, size: 0.6, turn: 38, kind: 0 }, { a: 149, out: 1, size: 0.66, turn: 44, kind: 0, flat: 0.8 }, { a: 165, out: 1, size: 0.56, turn: 20, kind: 1 },
  ],
  [
    { a: 15, out: -1, size: 0.7, turn: 58, kind: 0 }, { a: 29, out: 1, size: 1.04, turn: 56, kind: 1 }, { a: 45, out: -1, size: 0.76, turn: 44, kind: 1 },
    { a: 63, out: 1, size: 0.96, turn: 54, kind: 0, flat: 0.84 }, { a: 79, out: -1, size: 0.72, turn: 40, kind: 0 }, { a: 91, out: 1, size: 1, turn: 48, kind: 1 },
    { a: 119, out: 1, size: 0.86, turn: 50, kind: 0 }, { a: 106, out: -1, size: 0.68, turn: 38, kind: 0, flat: 0.85 }, { a: 133, out: -1, size: 0.6, turn: 40, kind: 1, flat: 0.8 }, { a: 147, out: 1, size: 0.68, turn: 42, kind: 1 }, { a: 164, out: 1, size: 0.56, turn: 22, kind: 0 },
  ],
];

export const PLACED = SPOTS.flatMap((spots, s) => spots.map(({ a, out, size, turn, kind, flat = 1 }) => {
  const side = s === 0 ? 1 : -1;
  const from = onStem(side, a, wave(a, side)), reach = 15 + 12 * size;
  /* Growing direction, leaning away from the stem by `turn`. */
  const grow = Math.atan2(-Math.sin(a * rad), side * Math.cos(a * rad)) + side * out * turn * rad;
  const base: P = [from[0] + Math.cos(grow) * reach, from[1] + Math.sin(grow) * reach];
  const along = grow - side * out * 0.7;
  const stalk = quad([from[0], from[1]], [from[0] + Math.cos(along) * reach * 0.7, from[1] + Math.sin(along) * reach * 0.7], base, 8);
  return {
    kind, delay: delay(a), stalk: brush(stalk, (t) => 5.5 - 2 * t),
    place: `translate(${base[0].toFixed(1)} ${base[1].toFixed(1)}) rotate(${(grow / rad + 90).toFixed(1)}) scale(${(size * flat * side).toFixed(2)} ${size.toFixed(2)})`,
  };
}));

/** Tendrils: a stroke that winds itself up. */
export const TENDRILS = ([[1, 38, 1, 62], [1, 80, -1, 40], [1, 135, 1, 52], [1, 168, -1, 34], [-1, 40, 1, 60], [-1, 104, 1, 56], [-1, 62, -1, 38], [-1, 168, -1, 34]] as const).map(([side, a, out, size]) => {
  let [x, y] = onStem(side, a, wave(a, side));
  let dir = Math.atan2(-Math.sin(a * rad), side * Math.cos(a * rad)) + side * out * 0.9;
  const pts: P[] = [[x, y]];
  for (let i = 0; i < 70; i++) {
    const t = i / 70, step = (size / 24) * (1 - 0.72 * t);
    dir += side * out * (i < 22 ? -0.035 : 0.05 + 0.24 * t);
    x += Math.cos(dir) * step; y += Math.sin(dir) * step;
    pts.push([x, y]);
  }
  return { d: brush(pts, (t) => 4 - 2.2 * t), delay: delay(a) + 0.2 };
});

/** Berries of a bunch hanging from 0 0, those at the back first. */
const ROWS = [[-16, 0, 16], [-27, -9, 10, 28], [-20, 0, 19], [-11, 9], [-1]];
export const BERRIES = ROWS.flatMap((row, r) => row.map((x, i): [number, number, number] => [x + (r % 2) * 1.5, 20 + r * 16.5 + ((i * 7 + r * 3) % 5) - 2, 11.2 - r * 0.35])).reverse();
export const BUNCHES = ([[1, 1, 1.16, -7], [-1, 1, 1.16, 9], [1, 78, 1.25, -6], [-1, 75, 1.25, 8]] as const).map(([side, a, size, tilt]) => {
  const [x, y] = a === 1 ? [500 + side * 31, side === 1 ? 893 : 882] : onStem(side, a, 412);
  return { place: `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${tilt}) scale(${size})`, delay: delay(a) + 0.5 };
});
