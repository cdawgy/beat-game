import type { Point } from '../../maths'
import type { Battle } from '../../state'
import { createClock, type PhraseClock } from '../phraseClock'
import type { Wall } from './walls'

export type Spot = { from: Point; to: Point; radius: number }

export type MusicalStatuesState = {
  kind: 'musicalStatues'
  clock: PhraseClock
  plans: Wall[][]
  plan: number
  nextPlan: number
  walls: Wall[]
  coming: Wall[] | null
  lanternHall: Point | null
  crowns: number
  stepCrowns: number
  hushes: number
  eyeStrikes: number
  dancedBeats: number
  openSongs: number
  isHushed: boolean
  isEyeOnlyWarning: boolean
  toll: number
  hushStartBar: number
  nextCalledHush: number
  isFighting: boolean
  arenaPlan: number
  arenaPlans: Wall[][]
  spots: Spot[]
  bossHealthAtHush: number
}

export const noWalls: Wall[] = []

export const createState = (plans: Wall[][]): MusicalStatuesState => ({
  kind: 'musicalStatues', clock: createClock(), plans, plan: 0, nextPlan: 0, walls: plans[0], coming: null, lanternHall: null,
  crowns: 0, stepCrowns: 0, hushes: 0, eyeStrikes: 0, dancedBeats: 0, openSongs: 0, isHushed: false, isEyeOnlyWarning: false, toll: 0,
  hushStartBar: 0, nextCalledHush: 0, isFighting: false, arenaPlan: 0, arenaPlans: [], spots: [], bossHealthAtHush: 0,
})

export const statuesOf = (battle: Battle) => battle.twist as MusicalStatuesState
