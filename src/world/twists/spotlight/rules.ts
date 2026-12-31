import type { BossKind } from '../../../bosses/bossList'
import { currentRealm } from '../../progress'
import type { Battle } from '../../state'
import type { ClockPhase, Cycle } from '../phraseClock'

export type Lamp = { offset: number; axis: 'along' | 'across'; turn: number; period: number; isFalse?: true }
export type Moves = { every: number; at: number; lead: number; glide: number }

export type Rules = {
  moves: Moves
  steps: number[]
  house: number
  radius?: number
  reach?: number
  stroll?: number
  isAlternating?: true
  isChained?: true
  overWater?: true
  lamps: (isDrop: boolean) => Lamp[]
}

export type BossRules = {
  moves: Moves
  radius: number
  reach: number
  markAway: number
  markFromBoss: number
  hasFalseLight?: true
  goesDark?: true
  fleesBoss?: true
}

const primary: Lamp = { offset: 0, axis: 'along', turn: 0, period: 8 }
const twin: Lamp = { offset: 0, axis: 'across', turn: Math.PI, period: 8 }
const usualMoves: Moves = { every: 8, at: 7, lead: 2, glide: 1 }

const usual: Rules = { moves: usualMoves, steps: [40, 60, 80], house: 1, lamps: (isDrop) => (isDrop ? [primary, twin] : [primary]) }

const realmRules: Record<string, Partial<Rules>> = {
  lamplitParade: { house: 2, stroll: 1.5, reach: 0, lamps: () => [primary] },
  velvetArcade: {
    house: 4, isAlternating: true, radius: 8,
    lamps: () => [{ offset: -8, axis: 'across', turn: 0, period: 8 }, { offset: 8, axis: 'across', turn: Math.PI, period: 8 }],
  },
  barrelYards: { house: 11.5, reach: 24, overWater: true, lamps: (isDrop) => (isDrop ? [{ ...primary, period: 16 }, { ...twin, period: 16 }] : [{ ...primary, period: 16 }]) },
  rooftopClub: { house: 22, isChained: true, radius: 6, reach: 6, lamps: () => [-14, 0, 14].map((offset) => ({ ...primary, offset })) },
  blueCellar: { house: 19, moves: { every: 4, at: 0, lead: 1, glide: 0.25 } },
}

const arena: BossRules = { moves: usualMoves, radius: 9, reach: 12, markAway: 6, markFromBoss: 4 }

const bossRules: Partial<Record<BossKind, Partial<BossRules>>> = {
  cardSharp: { hasFalseLight: true },
  smokeCat: { goesDark: true, markFromBoss: 10 },
  bandleader: { fleesBoss: true, moves: { every: 4, at: 0, lead: 1, glide: 0.5 }, markAway: 10, reach: 3 },
}

export const arenaLamp = primary
export const falseLamp: Lamp = { offset: 11, axis: 'along', turn: Math.PI, period: 8, isFalse: true }

export const rulesOfRealm = (battle: Battle): Rules => ({ ...usual, ...realmRules[currentRealm(battle).id] })
export const rulesOfBoss = (battle: Battle): BossRules => ({ ...arena, ...bossRules[currentRealm(battle).boss] })

export const movesOf = (battle: Battle) => (battle.stage === 'fightingBoss' ? rulesOfBoss(battle).moves : rulesOfRealm(battle).moves)

const phase = (name: string, bar: number, kind: ClockPhase['kind']): ClockPhase => ({ name, bar, kind })

export const cycle: Cycle = { bars: 32, phases: [phase('quiet', 1, 'quiet'), phase('build', 9, 'build'), phase('drop', 17, 'drop')] }

const barsOfPhase = 8
const inCycle = (time: number) => (time < 0 ? 0 : time % cycle.bars)

export const isDropAt = (time: number) => inCycle(time) >= 16

export const reachAt = (time: number) => (inCycle(time) < barsOfPhase ? 6 : 12)

const phaseRadius = (bar: number) => (bar < 8 ? 11 : bar < 16 ? 9 : 8)

export const radiusAt = (time: number) => {
  const bar = inCycle(time)
  const radius = phaseRadius(bar)
  const before = time < 1 ? radius : phaseRadius(inCycle(time - 1))
  const settled = Math.min(1, bar - Math.floor(bar / barsOfPhase) * barsOfPhase)
  return before + (radius - before) * settled
}
