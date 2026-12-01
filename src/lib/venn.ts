// Area-proportional two-circle Euler diagram: circle areas match the two list
// sizes and the overlap area matches the mutual count.

export interface Circle {
  cx: number
  cy: number
  r: number
}

/** Overlap area of two circles with radii r1, r2 whose centres are d apart. */
export function overlapArea(r1: number, r2: number, d: number): number {
  if (d >= r1 + r2) return 0
  if (d <= Math.abs(r1 - r2)) return Math.PI * Math.min(r1, r2) ** 2
  const a = r1 * r1 * Math.acos((d * d + r1 * r1 - r2 * r2) / (2 * d * r1))
  const b = r2 * r2 * Math.acos((d * d + r2 * r2 - r1 * r1) / (2 * d * r2))
  const c = 0.5 * Math.sqrt((-d + r1 + r2) * (d + r1 - r2) * (d - r1 + r2) * (d + r1 + r2))
  return a + b - c
}

/** Centre distance giving the target overlap area (overlap shrinks as d grows). */
export function distanceFor(r1: number, r2: number, target: number): number {
  let lo = Math.abs(r1 - r2)
  let hi = r1 + r2
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2
    if (overlapArea(r1, r2, mid) > target) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}

/** Lay out "you follow" (a, left) and "follow you" (b, right) inside width x height. */
export function layout(following: number, followers: number, mutuals: number, width: number, height: number, pad = 8) {
  const r1 = Math.sqrt(following / Math.PI)
  const r2 = Math.sqrt(followers / Math.PI)
  // No mutuals: leave a small visible gap instead of touching.
  const d = mutuals === 0 ? r1 + r2 + 0.08 * Math.max(r1, r2) : distanceFor(r1, r2, mutuals)
  const left = Math.min(-r1, d - r2)
  const right = Math.max(r1, d + r2)
  const tall = 2 * Math.max(r1, r2)
  const s = Math.min((width - 2 * pad) / (right - left || 1), (height - 2 * pad) / (tall || 1))
  const offset = (width - (right - left) * s) / 2 - left * s
  const a: Circle = { cx: offset, cy: height / 2, r: r1 * s }
  const b: Circle = { cx: offset + d * s, cy: height / 2, r: r2 * s }
  return { a, b }
}
