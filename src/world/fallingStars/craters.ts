import { isBoss } from '../creatures'
import { distanceBetween, type Point } from '../maths'
import type { Enemy } from '../state'
import { craterBars, starRadius, type FallingStarsState } from './state'

const extraDamageShare = 1.25

export const addCrater = (state: FallingStarsState, { x, z }: Point) => void state.craters.push({ x, z, barsLeft: craterBars })

export const coolCraters = (state: FallingStarsState, barsPassed: number) => {
  for (const crater of state.craters) crater.barsLeft -= barsPassed
  if (state.craters.length && state.craters[0].barsLeft <= 0) state.craters.shift()
}

export const craterDamageShare = ({ craters }: FallingStarsState, enemy: Enemy) =>
  !isBoss(enemy) && craters.some((crater) => distanceBetween(crater, enemy.position) < starRadius) ? extraDamageShare : 1
