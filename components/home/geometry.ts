import { JOURNEYS } from "./journeys";

type Point = [number, number];

/** Column width at the 900px breakpoint. Below it the systems run down the screen instead of across it. */
export const WIDE = 810;

const curve = (a: Point, b: Point, down: boolean): [Point, Point, Point, Point] =>
  down
    ? [a, [a[0], (a[1] + b[1]) / 2], [b[0], (a[1] + b[1]) / 2], b]
    : [a, [(a[0] + b[0]) / 2, a[1]], [(a[0] + b[0]) / 2, b[1]], b];

function length([a, b, c, d]: [Point, Point, Point, Point]) {
  let total = 0;
  let previous = a;
  for (let i = 1; i <= 100; i++) {
    const t = i / 100;
    const u = 1 - t;
    const next = [0, 1].map(
      (k) => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k],
    ) as Point;
    total += Math.hypot(next[0] - previous[0], next[1] - previous[1]);
    previous = next;
  }
  return total;
}

/**
 * Lays the chart out for a given width. Every stop sits exactly on its system's
 * line; paths are kept apart along the time axis only.
 */
export function layout(width: number) {
  const wide = width >= WIDE;

  const lineStart = Math.min(220, width * 0.137);
  const first = lineStart + 60;
  const step = (width - 90 - first) / 5;

  const narrow = Math.min(width, 560);
  const spread = (narrow - 68) / 4;

  const height = wide ? 480 : 460;
  const lanes = [0, 1, 2, 3, 4].map((i) => (wide ? 40 + i * 92 : 34 + i * spread));

  const paths = JOURNEYS.map((journey, k) => {
    const shift = k - 1.5;
    const points = journey.steps.map(([system], i): Point =>
      wide ? [first + i * step + shift * 14, lanes[system]] : [lanes[system], 66 + i * 74 + shift * 14],
    );
    let d = `M${points[0].join(" ")}`;
    const reached = [0];
    for (let i = 1; i < points.length; i++) {
      const segment = curve(points[i - 1], points[i], !wide);
      d += `C${segment.slice(1).map((p) => p.join(" ")).join(" ")}`;
      reached.push(reached[i - 1] + length(segment));
    }
    const total = reached[reached.length - 1];
    return { d, points, fractions: reached.map((x) => (x / total) * 100) };
  });

  return { wide, width, height, lanes, lineStart, step, paths };
}
