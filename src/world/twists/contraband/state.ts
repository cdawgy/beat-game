import type { Point } from '../../maths'
import type { Battle, Enemy } from '../../state'
import { createClock, type PhraseClock } from '../phraseClock'

export type Song = { position: Point; from: Point; bornBar: number; readyBar: number; fadesBar: number }
export type LampHours = { callBar: number; burnBar: number; outBar: number }
export type Lamp = LampHours & { position: Point; radius: number; pays: number; isFull: boolean; landmark: number; path: Point[]; travelled: number; wasEntered: boolean }
export type Thief = { enemy: Enemy; untilBar: number; flight: Point }

export type ContrabandState = {
  kind: 'contraband'
  clock: PhraseClock
  sack: number
  owed: number
  delivered: number
  stepDelivered: number
  bestDelivery: number
  isDared: boolean
  songs: Song[]
  lamps: Lamp[]
  lastLandmarks: number[]
  lastBeside: number
  thieves: Thief[]
  bitesReadyAt: WeakMap<Enemy, number>
  searchers: Enemy[]
  droppedInBar: { bar: number; count: number }
  toll: number
  isFighting: boolean
}

export const createState = (): ContrabandState => ({
  kind: 'contraband', clock: createClock(), sack: 0, owed: 0, delivered: 0, stepDelivered: 0, bestDelivery: 0, isDared: false,
  songs: [], lamps: [], lastLandmarks: [], lastBeside: -1, thieves: [], bitesReadyAt: new WeakMap(), searchers: [],
  droppedInBar: { bar: 0, count: 0 }, toll: 0, isFighting: false,
})

export const contrabandOf = (battle: Battle) => battle.twist as ContrabandState
