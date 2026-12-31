import type { Point } from '../../maths'
import type { Battle, Enemy } from '../../state'
import { createClock, type PhraseClock } from '../phraseClock'

export type Lane = { ahead: number; behind: number }
export type Place = { mark: Point; heading: number; along: Lane; across: Lane; sides?: Record<number, Lane>; still?: true }
export type Light = { position: Point; radius: number; counts: boolean; isFalse: boolean }

export type SpotlightState = {
  kind: 'spotlight'
  clock: PhraseClock
  place: Place
  from: Place
  next: Place | null
  movedAt: number
  moveBars: number
  lights: Light[]
  isHeroInside: boolean
  isHeroOnStage: boolean
  isBossUnlit: boolean
  isFighting: boolean
  applause: number
  lastClapBar: number
  outsideSinceBar: number
  searchUntil: number
  hitThisStep: boolean
  barClaps: { bar: number; lights: number[]; earned: number; isDoubled: boolean }
  encoreUntil: number
  encored: WeakSet<Enemy>
  quarters: number
  darkFrom: number
  darkUntil: number
}

const open: Lane = { ahead: 0, behind: 0 }

export const placeAt = ({ x, z }: Point, heading = 0, along = open, across = open): Place => ({ mark: { x, z }, heading, along, across })

export const createState = (place: Place): SpotlightState => ({
  kind: 'spotlight', clock: createClock(), place, from: place, next: null, movedAt: -1000, moveBars: 1, lights: [], isHeroInside: false, isHeroOnStage: false, isBossUnlit: false, isFighting: false,
  applause: 0, lastClapBar: 0, outsideSinceBar: 0, searchUntil: 0, hitThisStep: false, barClaps: { bar: 0, lights: [], earned: 0, isDoubled: false },
  encoreUntil: 0, encored: new WeakSet(), quarters: 0, darkFrom: 0, darkUntil: 0,
})

export const spotlightOf = (battle: Battle) => battle.twist as SpotlightState
