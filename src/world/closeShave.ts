import { heroOf } from './heroes'
import type { Point } from './maths'
import type { Battle, Strike } from './state'
import { distanceOutside } from './strikeShapes'

export const isCloseShave = (battle: Battle, strike: Strike, player: Point) => {
  const { closeShave } = heroOf(battle)
  return closeShave !== undefined && distanceOutside(strike, player) <= closeShave.reach
}

export const rewardShave = (battle: Battle) => {
  battle.shaveLeft = heroOf(battle).closeShave?.bars ?? 0
}

export const countShave = (battle: Battle, bars: number) => {
  battle.shaveLeft = Math.max(0, battle.shaveLeft - bars)
}

export const closeShaveGain = (battle: Battle) => (battle.shaveLeft > 0 ? (heroOf(battle).closeShave?.damageGain ?? 1) : 1)
