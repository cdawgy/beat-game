import { currentRealm } from '../../progress'
import type { Point } from '../../maths'
import type { RealmMap } from '../../realmMap'
import type { Battle, Strike } from '../../state'
import { createClock, type PhraseClock } from '../phraseClock'
import { rulesOfRealm } from './realmRules'

export const lineLimit = 18
export const dancerLooks = 5

export type Dancer = { position: Point; facing: number; look: number; wokeAt: number; footprints: Point[] }
export type Statue = { position: Point; facing: number; look: number; group: number; canWakeAt: number; isWaking: boolean }
export type Stone = { position: Point; radius: number; need: number; isSinging: boolean }
export type Ring = { points: Point[]; size: number }
export type Reveller = { stone: number; angle: number; look: number }

export type RingDanceState = {
  kind: 'ringDance'
  clock: PhraseClock
  now: number
  line: Dancer[]
  statues: Statue[]
  revellers: Reveller[]
  freed: Dancer[]
  marked: WeakMap<Strike, Set<Dancer>>
  short: { by: number; isLine: boolean; at: number } | null
  stones: Stone[]
  closing: Ring | null
  struck: (Ring & { at: number }) | null
  lit: number
  lastRingAt: number
  lastRing: { size: number; kills: number }
  lastBossRingAt: number
  barsWithoutRing: number
  stoppedUntil: number
  silenceAt: number | null
  hasSilenced: boolean
  stareAt: number | null
  wholeLineLostAt: { at: number; position: Point; size: number } | null
  isSeeded: boolean
  isFighting: boolean
  halfBeats: number
  nextGroup: number
  nextLook: number
  ground: { base: RealmMap; steps: number; map: RealmMap } | null
}

export const createState = (battle: Battle, map: RealmMap): RingDanceState => {
  const { needs, radii } = rulesOfRealm(currentRealm(battle))
  return {
    kind: 'ringDance', clock: createClock(), now: 0, line: [], statues: [], revellers: [], freed: [], marked: new WeakMap(), short: null,
    stones: map.landmarks.map(({ position }) => ({ position, radius: radii[0], need: needs[0], isSinging: false })),
    closing: null, struck: null, lit: -1, lastRingAt: -10, lastRing: { size: 0, kills: 0 }, lastBossRingAt: -100, barsWithoutRing: 0,
    stoppedUntil: 0, silenceAt: null, hasSilenced: false, stareAt: null, wholeLineLostAt: null, isSeeded: false, isFighting: false,
    halfBeats: 0, nextGroup: 0, nextLook: 0, ground: null,
  }
}

export const ringDanceOf = (battle: Battle) => battle.twist as RingDanceState
