import { mapOf } from '../mapOf'
import { distanceBetween, type Point } from '../maths'
import type { Battle } from '../state'
import { dryArenaRadius, floodStepAt } from './flooding'
import type { TideState } from './state'

export const graceBars = 0.9

export const tideOf = ({ twist }: Battle): TideState | null => (twist?.kind === 'tide' ? twist : null)

export const isFlooded = (battle: Battle, point: Point) => {
  const tide = tideOf(battle)
  if (!tide?.water) return false
  const map = mapOf(battle)
  if (battle.stage === 'fightingBoss') return distanceBetween(point, map.arena.position) > dryArenaRadius(map, tide.water)
  const step = floodStepAt(map, tide.floodSteps, point)
  return step > 0 && step <= tide.water
}

export const isStinging = (battle: Battle) => {
  const tide = tideOf(battle)
  return !!tide && tide.wetSince !== null && battle.previousBar - tide.wetSince >= graceBars
}
