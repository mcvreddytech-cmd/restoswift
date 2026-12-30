export type Point = readonly [number, number];

const n = (v: number) => Math.round(v * 10) / 10;

/** Smooth SVG path through a list of points (Catmull-Rom converted to cubic Béziers). */
export function smoothPath(points: readonly Point[]): string {
  const at = (i: number): Point => points[Math.max(0, Math.min(points.length - 1, i))] ?? [0, 0];
  let d = `M${n(at(0)[0])} ${n(at(0)[1])}`;
  for (let i = 0; i < points.length - 1; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    d += `C${n(p1[0] + (p2[0] - p0[0]) / 6)} ${n(p1[1] + (p2[1] - p0[1]) / 6)} ${n(p2[0] - (p3[0] - p1[0]) / 6)} ${n(p2[1] - (p3[1] - p1[1]) / 6)} ${n(p2[0])} ${n(p2[1])}`;
  }
  return d;
}

export const CHANNELS = ['Dine-in', 'Online', 'Delivery', 'Pickup'] as const;

const STEPS = 22;
const ease = (t: number) => t * t * (3 - 2 * t);

/** Offsets that turn a clean channel line into a knot. Hand-tuned, one set of waves per channel. */
const KNOTS: readonly (readonly [number, number, number, number])[] = [
  [2.6, 0.2, 3.4, 1.1],
  [3.3, 1.9, 2.3, 4.0],
  [2.2, 3.6, 3.9, 2.4],
  [3.7, 5.1, 2.8, 0.3],
];

/**
 * Path for one order channel inside a w × h box.
 * tangle = 1 is the knot, tangle = 0 is the merged line.
 */
export function channelPath(index: number, w: number, h: number, tangle: number): string {
  const startY = (h * (index + 0.5)) / CHANNELS.length;
  const mergeAt = 0.62;
  const [a, b, c, d] = KNOTS[index] ?? [2, 0, 3, 1];
  const points: Point[] = [];
  for (let i = 0; i <= STEPS; i++) {
    const t = i / STEPS;
    const straightY = startY + (h / 2 - startY) * ease(Math.min(1, t / mergeAt));
    // The knot fades to nothing at both ends, so the line always leaves its source and reaches the kitchen.
    const envelope = Math.sin(Math.PI * t) ** 0.8 * tangle;
    const x = t * w + Math.sin(t * Math.PI * 2 * a + b) * w * 0.15 * envelope;
    const y = straightY + Math.sin(t * Math.PI * 2 * c + d) * h * 0.36 * envelope;
    points.push([x, Math.max(6, Math.min(h - 6, y))]);
  }
  return smoothPath(points);
}
