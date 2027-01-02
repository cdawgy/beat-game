import { distanceBetween, headingBetween, type Point } from '../world/maths'
import type { Landmark } from '../world/realmMap'
import type { BossAttack, Enemy } from '../world/state'
import type { PhraseStart } from '../world/strikeShapes'

const slack = 1
const roomAfterDash = 1
const roomAtGate = 0.8
const dashStride = 0.5
const justLanded = 0.1

export const toward = (from: Point, to: Point, mostLength: number): Point => {
  const heading = headingBetween(from, to)
  const length = Math.min(distanceBetween(from, to), mostLength)
  return { x: heading.x * length, z: heading.z * length }
}

export const hurryTo = (from: Point, player: Point, mostLength: number, comfortableDistance: number) => toward(from, player, Math.min(mostLength, Math.max(0, distanceBetween(from, player) - comfortableDistance - slack)))

export const wellInside = (point: Point, { position, radius }: Landmark, room: number): Point => {
  const away = distanceBetween(point, position)
  const most = radius - room
  if (away <= most) return { ...point }
  const heading = headingBetween(position, point)
  return { x: position.x + heading.x * most, z: position.z + heading.z * most }
}

const notesOf = (attack: BossAttack | undefined): BossAttack['notes'] => (attack ? [...notesOf(attack.unfinished), ...attack.notes] : [])

const endOfDash = (from: Point, heading: Point, length: number, { arena: { position, radius }, gateZ }: PhraseStart): Point => {
  let at = from
  for (let left = length; left > 0; left -= dashStride) {
    const step = Math.min(dashStride, left)
    const next = { x: at.x + heading.x * step, z: Math.min(at.z + heading.z * step, gateZ - roomAtGate) }
    const away = distanceBetween(next, position)
    if (away > radius - roomAfterDash && away > distanceBetween(at, position)) return at
    at = next
  }
  return at
}

export const nextDashFrom = ({ position, dash, attack }: Enemy, start: PhraseStart): Point => {
  const coming = notesOf(attack).filter((note) => note.callBar + 1 > start.callBar - justLanded).flatMap(({ shapes }) => shapes).findLast(({ effect }) => effect === 'dash')
  const [from, heading, length] = coming ? [coming.centre, coming.heading, coming.length] : dash ? [position, dash.heading, dash.distanceLeft] : [position, null, 0]
  return heading ? endOfDash(from, heading, length, start) : position
}
