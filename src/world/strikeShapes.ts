import type { Point } from './maths'
import type { Enemy, Strike } from './state'

export type Shape = Pick<Strike, 'shape' | 'effect' | 'centre' | 'heading' | 'length' | 'width' | 'mark'>
export type Phrase = (boss: Enemy, player: Point, note: number, notes: number) => Shape[]

const nowhere: Point = { x: 0, z: 1 }

export const turned = (angle: number): Point => ({ x: Math.sin(angle), z: Math.cos(angle) })
export const nearby = (point: Point, spread: number): Point => ({ x: point.x + (Math.random() * 2 - 1) * spread, z: point.z + (Math.random() * 2 - 1) * spread })

export const bearing = (from: Point, to: Point) => Math.atan2(to.x - from.x, to.z - from.z)
export const onward = (from: Point, angle: number, distance: number): Point => ({ x: from.x + Math.sin(angle) * distance, z: from.z + Math.cos(angle) * distance })
export const squaresNear = (point: Point, side: number, reach: number, colour: number): Point[] => {
  const first = (along: number) => Math.floor((along - reach) / side)
  const count = Math.ceil((reach * 2) / side) + 1
  return Array.from({ length: count * count }, (_, index) => ({ column: first(point.x) + (index % count), row: first(point.z) + Math.floor(index / count) }))
    .filter(({ column, row }) => ((column + row) & 1) === colour)
    .map(({ column, row }) => ({ x: (column + 0.5) * side, z: (row + 0.5) * side }))
    .filter((centre) => Math.hypot(centre.x - point.x, centre.z - point.z) <= reach)
}

export const circle = (effect: 'slam' | 'leap', centre: Point, radius: number): Shape => ({ shape: 'circle', effect, centre: { ...centre }, heading: nowhere, length: radius, width: radius })
export const line = (effect: 'dash' | 'beam' | 'shot', from: Point, heading: Point, length: number, width: number): Shape => ({ shape: 'line', effect, centre: { ...from }, heading, length, width })

export const aimed = (effect: 'dash' | 'beam' | 'shot', from: Point, at: Point, length: number, width: number, aside = 0): Shape => line(effect, from, turned(bearing(from, at) + aside), length, width)

export const starburst = (from: Point, points: number, twist: number) =>
  Array.from({ length: points }, (_, index) => line('shot', from, turned((index / points) * Math.PI * 2 + twist), 8, 0.5))
