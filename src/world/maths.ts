export type Point = { x: number; z: number }

export const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value))

export const smoothstep = (low: number, high: number, value: number) => {
  const progress = clamp((value - low) / (high - low), 0, 1)
  return progress * progress * (3 - 2 * progress)
}

export const distanceBetween = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.z - b.z)

export const easeToward = (current: number, target: number, ratePerSecond: number, seconds: number) =>
  target + (current - target) * Math.exp(-ratePerSecond * seconds)

export const headingBetween = (from: Point, to: Point): Point => {
  const distance = distanceBetween(from, to) || 0.001
  return { x: (to.x - from.x) / distance, z: (to.z - from.z) / distance }
}

export const shuffle = <T>(items: T[]) => {
  const shuffled = [...items]
  for (let index = shuffled.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1))
    ;[shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]]
  }
  return shuffled
}
