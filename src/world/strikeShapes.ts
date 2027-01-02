import { clamp, type Point } from './maths'
import type { Landmark } from './realmMap'
import type { Enemy, Strike } from './state'

export type Shape = Pick<Strike, 'shape' | 'effect' | 'centre' | 'heading' | 'length' | 'width' | 'mark' | 'hollow' | 'spread' | 'haven' | 'ride'>
export type PhraseStart = { aim: number; target: Point; roll: number; arena: Landmark; gateZ: number; before: Shape[]; callBar: number }
export type Phrase = ((boss: Enemy, player: Point, note: number, notes: number, start: PhraseStart) => Shape[]) & { move?: string }

export const move = (name: string, phrase: Phrase): Phrase => Object.assign(phrase, { move: name })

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

export const arc = (centre: Point, angle: number, spread: number, hollow: number, reach: number): Shape => ({ shape: 'arc', effect: 'slam', centre: { ...centre }, heading: turned(angle), length: reach, width: reach, hollow, spread })
export const wedge = (from: Point, angle: number, spread: number, reach: number) => arc(from, angle, spread, 0, reach)
export const ring = (centre: Point, hollow: number, reach: number) => arc(centre, 0, Math.PI, hollow, reach)
export const allBut = (haven: Point, room: number, centre: Point, reach: number): Shape => ({ ...ring(centre, room, reach), haven: { ...haven } })
export const riding = (shape: Shape, ...ride: Point[]): Shape => ({ ...shape, ride })

const outsideArc = ({ centre, heading, width, hollow = 0, spread = Math.PI, haven = centre }: Shape, point: Point) => {
  const away = Math.hypot(point.x - centre.x, point.z - centre.z)
  const fromEdges = Math.max(away - width, hollow - Math.hypot(point.x - haven.x, point.z - haven.z))
  if (spread >= Math.PI) return fromEdges
  const turn = bearing(centre, point) - Math.atan2(heading.x, heading.z)
  const aside = Math.abs(Math.atan2(Math.sin(turn), Math.cos(turn))) - spread
  return Math.max(fromEdges, away * (aside > Math.PI / 2 ? 1 : Math.sin(aside)))
}

export const distanceOutside = (strike: Shape, { x, z }: Point) => {
  const { shape, centre, heading, length, width } = strike
  const offsetX = x - centre.x
  const offsetZ = z - centre.z
  if (shape === 'circle') return Math.hypot(offsetX, offsetZ) - width
  if (shape === 'arc') return outsideArc(strike, { x, z })
  const along = offsetX * heading.x + offsetZ * heading.z
  const across = Math.abs(offsetX * heading.z - offsetZ * heading.x)
  return Math.hypot(along - clamp(along, 0, length), Math.max(0, across - width / 2))
}
