import type { Point } from '../../maths'
import type { RealmMap } from '../../realmMap'
import type { Battle, Enemy, Strike } from '../../state'
import { createClock, type PhraseClock } from '../phraseClock'
import { gatesOf, type Gate } from './plan'

export type NorthernGaleState = {
  kind: 'northernGale'
  clock: PhraseClock
  base: Point
  heading: Point
  nextHeading: Point
  turnsDone: number
  isTurning: boolean
  strength: number
  gates: (Gate & { isOpen: boolean })[]
  gate: number
  ride: number
  isRiding: boolean
  brokenBeats: number
  rideWasClean: boolean
  upwind: number
  openGales: number
  inLee: boolean
  last: Point | null
  message: { text: string; until: number } | null
  boostUntil: number
  isFighting: boolean
  stones: number
  crackingUntil: number
  push: Point
  enemyPush: Point
  lees: WeakMap<Enemy, { key: number; inLee: boolean }>
  perches: WeakMap<Enemy, { key: number; spot: Point | null }>
  retuned: WeakSet<Strike>
  ground: { base: RealmMap; isFighting: boolean; stones: number; map: RealmMap } | null
}

export const createState = (_: Battle, map: RealmMap): NorthernGaleState => {
  const gates = gatesOf(map).map((gate) => ({ ...gate, isOpen: false }))
  const axis = gates[0]?.axis ?? { x: 0, z: 1 }
  return {
    kind: 'northernGale', clock: createClock(), base: { ...axis }, heading: { ...axis }, nextHeading: { ...axis },
    turnsDone: 0, isTurning: false, strength: 0, gates, gate: 0, ride: 0, isRiding: false, brokenBeats: 0, rideWasClean: false, upwind: 0, openGales: 0,
    inLee: false, last: null, message: null, boostUntil: 0, isFighting: false, stones: 0, crackingUntil: 0,
    push: { x: 0, z: 0 }, enemyPush: { x: 0, z: 0 }, lees: new WeakMap(), perches: new WeakMap(), retuned: new WeakSet(), ground: null,
  }
}

export const galeOf = (battle: Battle) => battle.twist as NorthernGaleState
