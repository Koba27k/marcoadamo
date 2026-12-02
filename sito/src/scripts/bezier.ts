// cubic-bezier(x1, y1, x2, y2) come funzione t -> progresso, come in CSS e in Remotion.
export const bezier = (x1: number, y1: number, x2: number, y2: number) => {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const x = (u: number) => ((ax * u + bx) * u + cx) * u;
  const y = (u: number) => ((ay * u + by) * u + cy) * u;
  const dx = (u: number) => (3 * ax * u + 2 * bx) * u + cx;
  return (t: number) => {
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    let u = t;
    for (let i = 0; i < 8; i++) {
      const err = x(u) - t, d = dx(u);
      if (Math.abs(err) < 1e-6) return y(u);
      if (Math.abs(d) < 1e-6) break;
      u -= err / d;
    }
    let lo = 0, hi = 1; // ripiego: bisezione
    u = t;
    while (hi - lo > 1e-6) {
      if (x(u) < t) lo = u; else hi = u;
      u = (lo + hi) / 2;
    }
    return y(u);
  };
};
