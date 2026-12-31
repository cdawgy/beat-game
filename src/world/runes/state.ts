import type { Point } from '../maths'
import type { Battle, Strike } from '../state'
import type { PhraseClock } from '../twists/phraseClock'

export type Rune = {
  position: Point
  step: number
  dial: number
  isGold: boolean
  goldUntil: number
  warning: Strike | null
  burstAt: number
}

export type Dial = {
  centre: Point
  runes: Rune[]
  lastTouched: number
  sounded: number
  barsAway: number
  isDone: boolean
}

export type RunesState = {
  kind: 'runes'
  clock: PhraseClock
  field: Rune[]
  arena: Rune[]
  dials: Dial[]
  held: Rune[]
  isInArena: boolean
  calledStep: number | null
  soundedStep: number | null
  atDial: number | null
  wallBar: number
  isWatchingWall: boolean
  isWallEarned: boolean
}

export const lineSpan = 48
export const burstRadius = 2.6
export const goldRadius = 3.6
export const touchRadius = 1.7
export const dialRuneCount = 8
export const dialRingRadius = 7.5
export const dialReach = 16

export const runesOf = (battle: Battle): RunesState | null => (battle.twist?.kind === 'runes' ? battle.twist : null)

export const activeRunes = (state: RunesState) => (state.isInArena ? state.arena : state.field)

export const isWorkedOn = (state: RunesState, { dial }: Rune) => {
  if (dial < 0) return false
  const { runes, isDone } = state.dials[dial]
  return !isDone && runes.some(({ isGold }) => isGold)
}
