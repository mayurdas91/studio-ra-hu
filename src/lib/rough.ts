// Build-time "hand-cut" edges. Takes straight-line path data (M, L, H, V, Z, absolute)
// and wobbles every edge, so the artwork needs no runtime SVG filter. Paths with arcs pass through.
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

export function rough(d: string, amp = 3.2, step = 14): string {
  if (/[AaCcQqSsTt]/.test(d)) return d;
  const tokens = d.match(/[MLHVZ]|-?\d*\.?\d+/g) ?? [];
  const subs: { pts: [number, number][]; closed: boolean }[] = [];
  let cur: [number, number] = [0, 0], i = 0, cmd = '';
  const num = () => Number(tokens[i++]);
  while (i < tokens.length) {
    if (/[MLHVZ]/.test(tokens[i])) cmd = tokens[i++];
    if (cmd === 'Z') { subs[subs.length - 1].closed = true; continue; }
    if (cmd === 'M') { cur = [num(), num()]; subs.push({ pts: [cur], closed: false }); cmd = 'L'; continue; }
    if (cmd === 'L') cur = [num(), num()];
    else if (cmd === 'H') cur = [num(), cur[1]];
    else if (cmd === 'V') cur = [cur[0], num()];
    subs[subs.length - 1].pts.push(cur);
  }
  return subs.map(({ pts, closed }) => {
    const out: [number, number][] = [];
    const n = closed ? pts.length : pts.length - 1;
    for (let k = 0; k < n; k++) {
      const [x0, y0] = pts[k], [x1, y1] = pts[(k + 1) % pts.length];
      const len = Math.hypot(x1 - x0, y1 - y0), parts = Math.max(1, Math.round(len / step));
      const nx = -(y1 - y0) / (len || 1), ny = (x1 - x0) / (len || 1);
      for (let p = 0; p < parts; p++) {
        const t = p / parts, j = (rnd() - 0.5) * 2 * amp;
        out.push([x0 + (x1 - x0) * t + nx * j, y0 + (y1 - y0) * t + ny * j]);
      }
    }
    if (!closed) out.push(pts[pts.length - 1]);
    return 'M' + out.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L') + (closed ? 'Z' : '');
  }).join('');
}

export const rect = (x: number, y: number, w: number, h: number) => `M${x} ${y}H${x + w}V${y + h}H${x}Z`;

/** A band of an arc, as a polygon, so it can be roughened like everything else. */
export function arcBand(cx: number, cy: number, r: number, w: number, a0: number, a1: number, steps = 10) {
  const pt = (rr: number, a: number) => `${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + Math.sin(a) * rr).toFixed(1)}`;
  const outer = Array.from({ length: steps + 1 }, (_, k) => pt(r + w / 2, a0 + ((a1 - a0) * k) / steps));
  const inner = Array.from({ length: steps + 1 }, (_, k) => pt(r - w / 2, a1 - ((a1 - a0) * k) / steps));
  return 'M' + [...outer, ...inner].join('L') + 'Z';
}
